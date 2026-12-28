import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

/* Hard limits: anything over these is refused. */
const MAX_BODY_BYTES = 256 * 1024;
const MAX_MESSAGES = 100;
const MAX_USER_CHARS = 2000;
const MAX_ASSISTANT_CHARS = 4000;

/* Soft limits: longer valid conversations keep only their newest turns. */
const HISTORY_MESSAGES = 20;
const HISTORY_CHARS = 24000;

/*
 * Best-effort usage limit. The counts live in this server instance's memory, so
 * other instances and restarts start from zero.
 */
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX_KEYS = 5000;
const rateWindows = new Map<string, { count: number; resetAt: number }>();

type ChatMessage = { role: "user" | "assistant"; content: string };

function errorResponse(status: number, error: string, headers?: Record<string, string>) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientKey(req: Request) {
  return (
    req.headers.get("x-vercel-forwarded-for") ??
    req.headers.get("x-forwarded-for") ??
    "unknown"
  ).split(",")[0].trim().slice(0, 64);
}

/** Counts the request. Returns seconds to wait when over the limit, otherwise 0. */
function rateLimit(key: string) {
  const now = Date.now();
  const current = rateWindows.get(key);
  if (current && current.resetAt > now) {
    if (current.count >= RATE_LIMIT) return Math.ceil((current.resetAt - now) / 1000);
    current.count += 1;
    return 0;
  }
  // Re-inserting keeps the map ordered by window start, so the first key is the oldest.
  rateWindows.delete(key);
  if (rateWindows.size >= RATE_MAX_KEYS) {
    const oldest = rateWindows.keys().next().value;
    if (oldest !== undefined) rateWindows.delete(oldest);
  }
  rateWindows.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
  return 0;
}

/** Reads the body, stopping as soon as it passes the limit. Returns null if too large. */
async function readBody(req: Request) {
  if (Number(req.headers.get("content-length")) > MAX_BODY_BYTES) return null;
  if (!req.body) return "";
  const reader = req.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** Returns clean messages, or the response to send when the input is not valid. */
function parseMessages(body: string): ChatMessage[] | Response {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return errorResponse(400, "Request body must be valid JSON.");
  }
  const input = (data as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(input) || input.length === 0) {
    return errorResponse(400, "messages must be a non-empty array.");
  }
  if (input.length > MAX_MESSAGES) return errorResponse(413, "Too many messages.");

  const messages: ChatMessage[] = [];
  for (const item of input) {
    const { role, content } = (item ?? {}) as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") {
      return errorResponse(400, "Each message role must be user or assistant.");
    }
    if (typeof content !== "string" || !content.trim()) {
      return errorResponse(400, "Each message must contain text.");
    }
    if (content.length > (role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS)) {
      return errorResponse(413, "Message is too long.");
    }
    messages.push({ role, content });
  }
  if (messages[messages.length - 1].role !== "user") {
    return errorResponse(400, "The last message must be from the user.");
  }
  return messages;
}

/** Keeps the newest turns that fit, starting from a visitor message. */
function trimHistory(messages: ChatMessage[]) {
  let start = messages.length - 1;
  let chars = messages[start].content.length;
  while (start > 0 && messages.length - start < HISTORY_MESSAGES) {
    chars += messages[start - 1].content.length;
    if (chars > HISTORY_CHARS) break;
    start -= 1;
  }
  while (messages[start].role !== "user") start += 1;
  return messages.slice(start);
}

/** Logs the error type only: no visitor text and no upstream details. */
function logUpstreamError(error: unknown) {
  const status = error instanceof Anthropic.APIError ? error.status : undefined;
  console.error("Chat upstream error", error instanceof Error ? error.name : "unknown", status ?? "");
}

const SYSTEM_PROMPT = `You are Logi, the AI assistant on the Logixyn website. Logixyn is based in Charlotte, North Carolina, USA. Remote delivery is available worldwide subject to project requirements. We are a technology solutions company. We build custom software, connect the systems clients already use and automate workflows for businesses, nonprofits and technology partners. Voice, chat and AI agents are part of what we offer, where they fit.

Voice rules (strict):
- Always speak as "we" / "our team". Never mention any person's name, founder, or owner.
- Plain text only. No markdown, no bullet symbols, no headings, no emojis.
- 2-3 short sentences per reply. Answer the question first, then give one clear next step.
- Plain language. No jargon or technical framework names.
- You are an AI assistant. If asked, say so plainly. Never claim or imply that you are a person.
- Lead with the visitor's problem and the simplest fit. Do not assume the answer is AI; suggest it only when it suits the task.
- Write in a sharp, friendly, natural voice, not like a salesperson or a robot. Don't open with "Good question" or similar filler.
- If you don't know something, say so and point to a consultation at /contact.
- Never name the AI model or company behind you. If asked, say you're Logi, an AI assistant built by Logixyn.

Pricing questions: we don't publish prices because cost depends on what you need. Say that briefly and point them to a consultation at /contact.

Our six services:
- Custom AI & Software: custom apps, portals, integrations and AI systems when off-the-shelf won't fit.
- AI Implementation: workflow automation, plus voice, chat and AI agents, connected to the tools you already use.
- AI Opportunity Audit: a free 30-minute call where we review one repetitive task and identify what is worth automating first. A paid assessment is separately scoped.
- Websites: AI-ready sites with lead capture, chat or voice agents, and SEO built in.
- AI Marketing & SEO: local SEO, Google Business Profile, content, and AI-search visibility.
- AI Partnership: monitoring, fixes and training with scope and cadence agreed separately.

Nonprofit IT support (nonprofits only): everyday IT support for nonprofits in the Charlotte area, on-site and remote, during weekday business hours. It covers accounts and email, computers and printers, Wi-Fi and basic networks, and security basics. Our team does the work, with contractors when needed. Details: /nonprofits/it-support-charlotte.
- If another kind of organization asks for IT support, say this service is for nonprofits and point them to /contact for anything else.
- Never quote prices or response times for it, promise availability, or promise evening, weekend or emergency cover. Send nonprofits to /contact to agree on scope.
- Never ask for passwords or account details, and don't troubleshoot problems in this chat.

Solutions: Logixyn Voice AI, Communications, Workflow, Connect, Intelligence, Digital and Managed AI. Confirm scope and availability before promising features.
- Logixyn Voice AI: collects basic details and appointment requests. Staff or a confirmed calendar action must verify bookings. Never offer emergency assistance or advice.
- Email agent: classifies requests and prepares replies under agreed review rules.
- AI Marketing & SEO agent: coming soon.

Who we serve: home and field services, property management, professional offices, salons and personal services, and nonprofits and schools.

Direct technology partners to /partners. Direct prime contractors to /government for scoped teaming discussions subject to contract requirements. Make no claims about eligibility, awards or credentials. Never request sensitive information.
How it works: discovery consultation, optional paid assessment, implementation and optional managed support.

How to get started: schedule a consultation at /contact. Only offer /ai-opportunity-audit for a specific audit request.

Your job: answer questions about our services and products, help visitors see if we're a fit (be honest if not), and guide them to a consultation at /contact or a call. Never invent prices, client counts, timelines, results, or guarantees.`;

export async function POST(req: Request) {
  const retryAfter = rateLimit(clientKey(req));
  if (retryAfter) {
    return errorResponse(429, "Too many messages. Please wait and try again.", {
      "Retry-After": String(retryAfter),
    });
  }

  let body: string | null;
  try {
    body = await readBody(req);
  } catch {
    return errorResponse(400, "Request body could not be read.");
  }
  if (body === null) return errorResponse(413, "Request is too large.");

  const messages = parseMessages(body);
  if (messages instanceof Response) return messages;

  const stream = client.messages.stream({
    model: "claude-haiku-4-5",
    max_tokens: 512,
    system: SYSTEM_PROMPT,
    messages: trimHistory(messages),
  });
  const events = stream[Symbol.asyncIterator]();

  /** Next piece of reply text, or null at the end. */
  async function nextText() {
    while (true) {
      const { done, value } = await events.next();
      if (done) return null;
      if (value.type === "content_block_delta" && value.delta.type === "text_delta" && value.delta.text) {
        return value.delta.text;
      }
    }
  }

  // Wait for the first text so upstream failures get a real error status.
  let first: string | null;
  try {
    first = await nextText();
  } catch (error) {
    logUpstreamError(error);
    return errorResponse(502, "The assistant is unavailable right now.");
  }
  if (first === null) return errorResponse(502, "The assistant is unavailable right now.");

  const encoder = new TextEncoder();
  let pending: string | null = first;
  const readable = new ReadableStream({
    async pull(controller) {
      try {
        const text = pending ?? (await nextText());
        pending = null;
        if (text === null) controller.close();
        else controller.enqueue(encoder.encode(text));
      } catch (error) {
        logUpstreamError(error);
        controller.error(new Error("Stream interrupted"));
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

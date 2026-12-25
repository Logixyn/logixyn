"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Calendar } from "lucide-react";
import BookingModal from "@/components/BookingModal";

/** `failed` marks a turn that got no reply; it stays on screen but is not sent again. */
type Message = { role: "user" | "assistant"; content: string; failed?: boolean };

/* Keep within the limits in app/api/chat/route.ts. */
const MAX_INPUT_CHARS = 2000;
const MAX_HISTORY = 20;

function errorText(status?: number) {
  if (status === 429) return "You've sent a lot of messages in a short time. Please wait a few minutes and try again.";
  if (status === 400 || status === 413) return "I couldn't read that message. Please try a shorter one.";
  return "Sorry, I can't reply right now. Please try again in a moment.";
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content: "Hey! I'm Logi, Logixyn's AI assistant. Ask me about custom software, integrations, workflow automation, voice and chat agents, or how we work.",
};

/* Inline robot SVG — no external dependency */
function RobotFace({ size = 28, blinking = false }: { size?: number; blinking?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Antenna */}
      <line x1="16" y1="2" x2="16" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="2" r="1.5" fill="currentColor" />
      {/* Head */}
      <rect x="5" y="7" width="22" height="16" rx="4" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
      {/* Eyes */}
      {blinking ? (
        <>
          <line x1="11" y1="14" x2="13" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="19" y1="14" x2="21" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="12" cy="14" r="2" fill="currentColor" />
          <circle cx="20" cy="14" r="2" fill="currentColor" />
          <circle cx="12.7" cy="13.3" r="0.6" fill="white" fillOpacity="0.8" />
          <circle cx="20.7" cy="13.3" r="0.6" fill="white" fillOpacity="0.8" />
        </>
      )}
      {/* Mouth */}
      <path d="M11 19.5 Q16 22 21 19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Ears / bolts */}
      <rect x="3" y="12" width="2" height="5" rx="1" fill="currentColor" fillOpacity="0.5" />
      <rect x="27" y="12" width="2" height="5" rx="1" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  /* Occasional blink on the bubble */
  useEffect(() => {
    if (open) return;
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, 4000);
    return () => clearInterval(interval);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg: Message = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    setMessages([...next, { role: "assistant", content: "" }]);
    const history = next
      .filter((m) => !m.failed)
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content }));
    let status: number | undefined;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      status = res.status;
      if (!res.ok || !res.body) throw new Error();
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: acc }]);
      }
      if (!acc.trim()) throw new Error();
    } catch {
      setMessages([
        ...messages,
        { ...userMsg, failed: true },
        { role: "assistant", content: errorText(status), failed: true },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  }

  return (
    <div onKeyDown={event => { if (event.key === "Escape" && open) { setOpen(false); event.currentTarget.querySelector<HTMLButtonElement>('button[aria-label="Close chat"]')?.focus(); } }} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">

      {/* ── Chat panel ── */}
      {open && (
        <div
          className="flex w-[calc(100vw-2rem)] max-w-[340px] flex-col overflow-hidden rounded-[1.25rem] border border-line bg-surface shadow-[0_32px_80px_rgba(0,0,0,0.5)]"
          style={{ height: "min(440px, calc(100svh - 7rem))" }}
        >
          {/* Header */}
          <div className="relative flex items-center gap-3 px-4 py-4" style={{background:"#0c0a07"}}>
            {/* glow */}
            <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse at 20% 50%, var(--color-accent) 0%, transparent 60%)" }} aria-hidden />
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-surface">
              <RobotFace size={26} />
            </div>
            <div className="relative flex-1">
              <p className="text-sm font-bold text-white">Logi</p>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                <p className="text-xs text-white/80">Logixyn AI Assistant</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="relative text-white/80 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-surface">
                    <RobotFace size={18} />
                  </div>
                )}
                <div role={m.failed && m.role === "assistant" ? "alert" : undefined} className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "rounded-tr-sm bg-accent text-surface"
                    : "rounded-tl-sm bg-surface-muted text-ink"
                }`}>
                  {m.content
                    ? m.content
                    : (
                      <span className="inline-flex items-center gap-1 py-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: "300ms" }} />
                      </span>
                    )}
                  {m.role === "assistant" && m.failed && (
                    <a className="mt-2 block font-semibold text-accent underline" href="/contact">Contact our team</a>
                  )}
                  {m.role === "assistant" && !m.failed && i > 0 && !(loading && i === messages.length - 1) && /\b(book|call)\b/i.test(m.content) && (
                    <button
                      onClick={() => setBookingOpen(true)}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-surface transition-colors hover:bg-accent-strong"
                    >
                      <Calendar size={14} />
                      Book a free 30-min call
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <p className="px-4 py-2 text-xs text-muted">AI responses may be inaccurate. Avoid private information. <a className="underline" href="/privacy">Privacy</a> &middot; <a className="underline" href="/contact">Contact a person</a></p>
          <div className="border-t border-line px-3 py-2.5">
            <div className="flex items-center gap-2 rounded-full border border-line bg-surface-muted py-1 pl-4 pr-1 focus-within:border-accent transition-colors">
              <textarea
                aria-label="Message Logi" ref={inputRef}
                rows={1}
                maxLength={MAX_INPUT_CHARS}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                placeholder="Ask Logi anything..."
                className="h-5 flex-1 resize-none overflow-hidden bg-transparent text-sm leading-5 text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                onClick={send}
                disabled={!input.trim() || loading}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-surface transition-all hover:bg-accent-strong disabled:opacity-30"
                aria-label="Send"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Bubble ── */}
      <div className="relative">
        {/* Pulse ring */}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-accent opacity-30 animate-ping" style={{ animationDuration: "2.5s" }} aria-hidden />
        )}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close chat" : "Chat with Logi"}
          className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-accent text-surface shadow-[0_8px_40px_var(--color-accent-soft)] transition-transform hover:scale-105 active:scale-95"
        >
          {open
            ? <X size={22} />
            : <RobotFace size={34} blinking={blinking} />
          }
        </button>
      </div>
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

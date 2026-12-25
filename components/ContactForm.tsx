"use client";

import { useState, type FormEvent } from "react";
import InquiryNotice, { attribution } from "./InquiryNotice";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const industries = [
  "Healthcare",
  "Fintech & Finance",
  "Retail & E-Commerce",
  "Education",
  "Logistics & Supply Chain",
  "Professional Services",
  "Real Estate",
  "Field Services",
  "Hospitality",
  "Manufacturing",
  "Nonprofit",
  "Startup / Early Stage",
  "Other",
];

const projectTypes = [
  "Custom Software / Web App",
  "AI Agent or Automation",
  "Mobile app (discuss scope)",
  "Data platform or analytics (discuss scope)",
  "API / Backend System",
  "Business Process Automation",
  "Website or Marketing Site",
  "Not sure yet — let's talk",
];

const inputCls =
  "min-h-[44px] min-w-0 w-full rounded-card border border-muted bg-surface-muted px-4 py-3 text-base text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";

const selectCls =
  "min-h-[44px] w-full rounded-card border border-muted bg-surface-muted px-4 py-3 text-base text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";

export default function ContactForm() {
  const params = useSearchParams();
  const requested = params.get("topic") || "";
  const topic = requested === "nova" ? "voice-ai" : requested;
  const preset = params.get("intent");
  const [intent, setIntent] = useState(preset === "teaming" || preset === "partner" || preset === "nonprofit" ? preset : "commercial");
  const needsOrganization = intent === "teaming" || intent === "partner";
  const [state, setState] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const sent = state === "sent";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...attribution() }),
      });
      if (!res.ok || (await res.json()).ok !== true) throw new Error();
      setState("sent");
      window.dispatchEvent(new CustomEvent("inquiry-sent", { detail: { intent } }));
    } catch { setState("error"); }
  }

  if (sent) {
    return (
      <div role="status" tabIndex={-1} ref={node => node?.focus()} className="flex flex-col items-center justify-center rounded-card border border-accent/40 bg-surface-muted px-8 py-16 text-center">
        <CheckCircle size={48} className="text-accent" strokeWidth={1.5} />
        <h2 className="mt-6 font-heading text-2xl font-bold">Message received.</h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Thanks for reaching out. We’ll follow up by email. In the meantime, feel free to{" "}
          <a href={siteConfig.bookCallUrl} className="text-accent hover:underline">
            book a call
          </a>{" "}
          if you&apos;d rather talk sooner.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit}
      action={siteConfig.formEndpoint}
      method="POST"
      className="flex min-w-0 flex-col gap-5"
    >
      {topic && /^[a-z0-9_-]{1,80}$/i.test(topic) && <p className="text-sm text-muted">Inquiry topic: {topic.replaceAll("-"," ")}</p>}
      <p className="text-sm text-muted">We follow up by email. This form does not book a meeting. Use public information only. Exclude credentials, client records, classified information, CUI and nonpublic solicitation details.</p>
      <input type="hidden" name="_subject" value={"Logixyn inquiry: " + intent} />
      <label className="grid gap-2 text-sm font-medium">Inquiry type
        <select name="intent" value={intent} className={selectCls} onChange={e => setIntent(e.target.value)}>
          <option value="commercial">Business or technology project</option>
          <option value="nonprofit">Nonprofit, school or RFP</option>
          <option value="teaming">Government contracting and teaming</option>
          <option value="partner">Technology partnership</option>
        </select>
      </label>
      {needsOrganization && <>
        <label>Contact role<input className={inputCls} name="role" /></label>
        {intent === "teaming" && <label>Public opportunity ID (optional)<input className={inputCls} name="opportunity" /></label>}
        <label>Deadline (optional)<input className={inputCls} name="deadline" type="date" /></label>
      </>}
      <InquiryNotice />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputCls}
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="_replyto"
            type="email"
            required
            autoComplete="email"
            className={inputCls}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-medium">
            Organization {needsOrganization && "(required)"}
          </label>
          <input
            id="company"
            name="company" required={needsOrganization}
            type="text"
            autoComplete="organization"
            className={inputCls}
            placeholder="Your company"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputCls}
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="industry" className="text-sm font-medium">
            Industry
          </label>
          <select id="industry" name="industry" className={selectCls}>
            <option value="">Select your industry</option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="project_type" className="text-sm font-medium">
            Project type
          </label>
          <select id="project_type" name="project_type" className={selectCls}>
            <option value="">What are we building?</option>
            {projectTypes.map((pt) => (
              <option key={pt} value={pt}>
                {pt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          {intent === "teaming" ? "Describe the requested work package" : intent === "partner" ? "How could our teams work together?" : "Tell us about your project"} <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="w-full rounded-card border border-muted bg-surface-muted px-4 py-3 text-base text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          placeholder="What should the project accomplish? Use a general example."
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="referral" className="text-sm font-medium">
          How did you hear about us?
        </label>
        <input
          id="referral"
          name="referral"
          type="text"
          className={inputCls}
          placeholder="Google, referral, LinkedIn…"
        />
      </div>

      <button
        type="submit" disabled={state === "sending"}
        className="mt-1 inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-pill bg-accent px-8 py-3.5 text-sm font-semibold text-surface transition-colors hover:bg-accent-strong"
      >
        {state === "sending" ? "Sending..." : "Send message"}
        <ArrowRight size={16} aria-hidden />
      </button>
      {state === "error" && <p role="alert" className="text-red-400">Unable to confirm delivery. Please try again or email {siteConfig.contactEmail}.</p>}
    </form>
  );
}

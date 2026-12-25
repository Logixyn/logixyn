"use client";

import InquiryNotice, { attribution } from "@/components/InquiryNotice";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

const industries = [
  "Field services",
  "Property management",
  "Professional services",
  "Salon/beauty",
  "Nonprofit",
  "Education",
  "Retail",
  "Other",
];
const teamSizes = ["1–5", "6–20", "21–50", "50+"];
const tools = ["Phone system", "Email", "CRM", "Scheduling", "Accounting", "Other"];
const timeWasters = [
  "Answering calls",
  "Email",
  "Scheduling",
  "Follow-ups",
  "Data entry",
  "Invoicing",
  "Reporting",
];
const timelines = ["As soon as possible", "1–3 months", "Just exploring"];
const budgets = ["Not sure yet", "Under $1,000", "$1,000–$5,000", "$5,000–$15,000", "$15,000+"];

const fieldCls =
  "min-h-[44px] min-w-0 w-full rounded-card border border-dark-muted bg-dark-card px-4 py-3 text-base text-dark-ink placeholder:text-dark-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent";

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      {children}
    </div>
  );
}

function Checkboxes({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="cursor-pointer focus-within:ring-2 focus-within:ring-accent rounded-pill border border-dark-muted bg-dark-card px-4 py-2 text-sm text-dark-muted transition-colors has-[:checked]:border-accent has-[:checked]:bg-accent-soft has-[:checked]:text-dark-ink"
          >
            <input type="checkbox" name={name} value={o} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ContactCta() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const [errors, setErrors] = useState<Record<string, string>>({});

  function validation(id: string) {
    return {
      "aria-invalid": Boolean(errors[id]),
      "aria-describedby": errors[id] ? id + "-error" : undefined,
      onInvalid: (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const message = event.currentTarget.validationMessage;
        setErrors((prev) => ({ ...prev, [id]: message }));
      },
      onInput: () => setErrors((prev) => ({ ...prev, [id]: "" })),
    };
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    const payload: Record<string, string> = {};
    for (const key of new Set(data.keys())) {
      payload[key] = data.getAll(key).map(String).join(", ");
    }
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, ...attribution(), intent: "audit" }),
      });
      const result = res.ok ? await res.json() : null;
      if (result?.ok === true) window.dispatchEvent(new CustomEvent("inquiry-sent", { detail: { intent: "audit" } }));
      setStatus(result?.ok === true ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="audit" tabIndex={-1} aria-labelledby="audit-title" className="relative scroll-mt-20 overflow-hidden bg-dark-bg py-section-lg text-dark-ink">
      <div aria-hidden className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="animate-orb absolute -bottom-56 left-[15%] h-[480px] w-[480px] rounded-full bg-accent/20 blur-[150px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Free AI Opportunity Audit
          </p>
          <h2 id="audit-title" className="mt-3 text-3xl font-bold sm:text-5xl">
            Let&apos;s find where AI fits in your business.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-dark-muted">
            {siteConfig.auditIntro}
          </p>
          <ul className="mt-10 space-y-4 text-sm text-dark-muted">
            {["One task to explore", "No obligation", "Clear pricing up front if you go ahead"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          {status === "sent" ? (
            <div role="status" tabIndex={-1} ref={(node) => node?.focus()} className="flex flex-col items-center rounded-card border border-accent/40 bg-dark-card px-8 py-16 text-center">
              <CheckCircle size={48} className="text-accent" strokeWidth={1.5} />
              <h3 className="mt-6 font-heading text-2xl font-bold">Audit request received.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-dark-muted">
                We’ll email you to arrange a time. No appointment has been booked yet.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex min-w-0 flex-col gap-6">
              <input type="hidden" name="_subject" value="New AI Opportunity Audit request" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="audit-name" label="Name" required>
                  <input id="audit-name" {...validation("audit-name")} name="name" required autoComplete="name" className={fieldCls} placeholder="Your name" />
                  {errors["audit-name"] && <span role="alert" id="audit-name-error" className="text-sm text-red-400">{errors["audit-name"]}</span>}
                </Field>
                <Field id="audit-email" label="Work email" required>
                  <input id="audit-email" {...validation("audit-email")} name="email" type="email" required autoComplete="email" className={fieldCls} placeholder="you@business.com" />
                  {errors["audit-email"] && <span role="alert" id="audit-email-error" className="text-sm text-red-400">{errors["audit-email"]}</span>}
                </Field>
              </div>
              <Field id="audit-task" label="What general challenge would you like to discuss?" required>
                <textarea id="audit-task" {...validation("audit-task")} name="one_task" required rows={3} className={fieldCls} placeholder="e.g. answering the phone after hours" />
                {errors["audit-task"] && <span role="alert" id="audit-task-error" className="text-sm text-red-400">{errors["audit-task"]}</span>}
              </Field>

              <InquiryNotice />
              <details className="min-w-0">
                <summary className="cursor-pointer py-3 font-medium text-accent">Add optional details about your business</summary>
                <div className="mt-3 flex flex-col gap-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="audit-time" label="Preferred contact time and time zone"><input className={fieldCls} name="preferred_time" id="audit-time" /></Field>
                <Field id="audit-phone" label="Phone">
                      <input id="audit-phone" name="phone" type="tel" autoComplete="tel" className={fieldCls} placeholder="(704) 000-0000" />
                    </Field>
                    <Field id="audit-business" label="Business name">
                      <input id="audit-business" name="business" autoComplete="organization" className={fieldCls} placeholder="Your business" />
                    </Field>
                    <Field id="audit-industry" label="Industry">
                      <select id="audit-industry" name="industry" className={fieldCls} defaultValue="">
                        <option value="">Select one</option>
                        {industries.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field id="audit-size" label="Team size">
                      <select id="audit-size" name="team_size" className={fieldCls} defaultValue="">
                        <option value="">Select one</option>
                        {teamSizes.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                  </div>

                  <Checkboxes name="tools" legend="Tools you use" options={tools} />
                  <Checkboxes name="time_wasters" legend="Biggest time-wasters" options={timeWasters} />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="audit-timeline" label="Timeline">
                      <select id="audit-timeline" name="timeline" className={fieldCls} defaultValue="">
                        <option value="">Select one</option>
                        {timelines.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field id="audit-budget" label="Budget range">
                      <select id="audit-budget" name="budget" className={fieldCls} defaultValue="">
                        <option value="">Select one</option>
                        {budgets.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                  </div>
                </div>
              </details>

              <div>
                <button
                  type="submit"
                  aria-describedby="audit-scheduling"
                  disabled={status === "sending"}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-pill bg-accent px-8 py-3.5 text-sm font-semibold text-surface transition-colors hover:bg-accent-strong disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : siteConfig.auditCtaLabel}
                  <ArrowRight size={16} aria-hidden />
                </button>
                {status === "error" && (
                  <p role="alert" className="mt-3 text-sm text-red-400">
                    Something went wrong. Please try again, or call us at {siteConfig.contactPhone}.
                  </p>
                )}
                <p id="audit-scheduling" className="mt-4 text-sm text-dark-muted">
                  Please omit client details, private processes and credentials. Sending this form does not book an appointment. We’ll email you to schedule your audit.
                  {siteConfig.voicePhone && (
                    <>
                      {" "}Prefer to talk now? Call Logixyn Voice AI at{" "}
                      <a href={`tel:${siteConfig.voicePhone.replace(/[^\d+]/g, "")}`} className="text-accent hover:underline">
                        {siteConfig.voicePhone}
                      </a>
                      .
                    </>
                  )}
                </p>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

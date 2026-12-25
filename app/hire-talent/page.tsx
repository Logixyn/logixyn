import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessagesSquare,
  Plus,
  ShieldCheck,
  UserCheck,
  Users,
  Workflow,
  Layers,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";
import { techCategories } from "@/lib/technologies";

export const metadata: Metadata = pageMetadata({
  path: "/hire-talent",
  title: "Hire Talent | Logixyn",
  description:
    "Work directly with the Logixyn team.",
  noindex: true,
});

const roles = [
  "Full-Stack Engineers",
  "Frontend Engineers (React / Next.js)",
  "Backend & API Engineers",
  "Mobile Engineers (React Native / iOS / Android)",
  "AI & Machine Learning Engineers",
  "Data & Cloud Engineers",
  "DevOps & Automation Engineers",
  "Product Designers (UX/UI)",
];

const engagementTypes = [
  {
    icon: Layers,
    name: "Project Team",
    description:
      "A senior engineer or small team scoped to one deliverable, start to finish.",
  },
  {
    icon: Users,
    name: "Staff Augmentation",
    description:
      "One or more engineers embedded in your existing team, working your sprint cycle.",
  },
  {
    icon: Workflow,
    name: "Dedicated Team",
    description:
      "A standing team assigned to your roadmap long-term — the closest thing to an in-house hire.",
  },
];

const why = [
  {
    icon: UserCheck,
    title: "Senior only",
    description:
      "Every engineer we place has shipped production software before. No trainees, no learning on your dime.",
  },
  {
    icon: Clock,
    title: "Fast to start",
    description:
      "A short technical conversation, not a month of interviews. Most engagements start within one to two weeks.",
  },
  {
    icon: MessagesSquare,
    title: "Direct communication",
    description:
      "You talk to the engineer doing the work — not a project manager relaying messages across a time zone.",
  },
  {
    icon: ShieldCheck,
    title: "No long-term lock-in",
    description:
      "Month-to-month by default. Scale the engagement up, down, or out whenever your roadmap changes.",
  },
];

const steps = [
  {
    step: "Tell us what you need",
    detail:
      "Skills, seniority, and how long you expect the engagement to run. A quick call is usually enough.",
  },
  {
    step: "Meet your engineer",
    detail:
      "We match you with someone who fits the work — you talk directly with them before anything is decided.",
  },
  {
    step: "Start shipping",
    detail:
      "Onboarding is fast because our engineers are senior. Most start contributing meaningfully in the first week.",
  },
];

const teamStructure = [
  {
    role: "Lead Engineer",
    detail: "Owns architecture and technical decisions. Your primary point of contact.",
  },
  {
    role: "Supporting Engineers",
    detail: "Added as scope requires — frontend, backend, mobile, or AI specialists.",
  },
  {
    role: "You",
    detail: "Set priorities and review progress directly — no relay, no translation layer.",
  },
];

const faqs = [
  {
    question: "How is this different from a staffing agency?",
    answer:
      "A staffing agency hands you a résumé and steps back. We stay involved — the engineer you hire is backed by a firm that can add capacity, cover gaps, or bring in a specialist if the project needs one.",
  },
  {
    question: "How fast can someone start?",
    answer:
      "Most engagements begin within one to two weeks of our first call, once we've matched you with the right engineer and confirmed scope.",
  },
  {
    question: "Can I talk to the engineer before committing?",
    answer:
      "Yes — always. You'll have a direct conversation with the engineer we propose before any engagement starts.",
  },
  {
    question: "What if the engagement isn't the right fit?",
    answer:
      "Engagements are month-to-month by default. If it's not working, you're not locked into a long contract to find out.",
  },
  {
    question: "Do you offer offshore or overseas teams?",
    answer:
      "No. Every engineer we place is US-based and senior — that's a deliberate choice, not a limitation. It's why communication stays direct and time zones stay aligned.",
  },
];

export default function HireTalentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line py-section">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="animate-orb absolute -top-32 right-[10%] h-[420px] w-[420px] rounded-full bg-accent/15 blur-[150px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Hire Talent
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Senior engineers, embedded with your team.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Extend your team with engineers who&apos;ve already shipped
              production software — not a resourcing pool, not a training
              ground. You get direct access to the person doing the work.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={siteConfig.bookCallUrl}
                className="btn-shine inline-flex items-center gap-2 rounded-pill bg-accent px-8 py-4 text-sm font-semibold text-surface transition-all hover:-translate-y-0.5 hover:bg-accent-strong"
              >
                Talk to us about hiring
                <ArrowRight size={16} aria-hidden />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-pill border border-line px-8 py-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                See project-based work instead
              </Link>
            </div>
          </Reveal>

          {/* Engagement type quick-cards */}
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {engagementTypes.map((type, i) => (
              <Reveal key={type.name} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-line bg-surface-muted p-6">
                  <type.icon size={22} className="text-accent" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-4 font-heading text-base font-semibold">
                    {type.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {type.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Roles we place
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              Whatever the gap in your team, we can likely fill it.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, i) => (
              <Reveal key={role} delay={i * 0.04}>
                <div className="flex items-center gap-3 rounded-card border border-line bg-surface-muted p-4">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-accent"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-sm font-medium text-ink">{role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="border-y border-band-line bg-band-bg py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Why hire through us
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              Not staffing. A team that happens to be flexible.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="h-full">
                <div className="border-beam flex h-full flex-col rounded-card border border-band-line bg-band-card p-6">
                  <item.icon
                    size={22}
                    className="text-accent"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <h3 className="mt-4 font-heading text-base font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              How it works
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              Three steps, not three months.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-line bg-surface-muted p-7">
                  <span className="font-heading text-3xl font-bold text-accent/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold">
                    {s.step}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {s.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team structure */}
      <section className="border-y border-band-line bg-band-bg py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              How a dedicated team is built
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              Simple structure, no hidden layers.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              No account managers, no offshore relay, no unnamed &quot;resources.&quot;
              Every engagement has the same flat structure:
            </p>
          </Reveal>
          <div className="relative mt-14">
            <div className="grid gap-6 sm:grid-cols-3">
              {teamStructure.map((item, i) => (
                <Reveal key={item.role} delay={i * 0.08} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-card border border-band-line bg-band-card p-7 text-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-pill bg-accent-soft font-heading text-sm font-bold text-accent">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-heading text-base font-semibold">
                      {item.role}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech strengths — categorized grid */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Stack coverage
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              Engineers fluent in the tools you already use.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {techCategories.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 0.05} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-line bg-surface-muted p-6">
                  <h3 className="font-heading text-sm font-semibold">
                    {cat.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cat.groups
                      .flatMap((g) => g.items)
                      .slice(0, 6)
                      .map((item) => (
                        <span
                          key={item}
                          className="rounded-pill border border-line px-2.5 py-1 text-xs text-muted"
                        >
                          {item}
                        </span>
                      ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8 text-center">
              <Link
                href="/technologies"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                View the full stack
                <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Inline hiring form */}
      <section className="relative overflow-hidden bg-dark-bg py-section-lg text-dark-ink">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-70" />
          <div className="animate-orb absolute -bottom-56 left-[15%] h-[480px] w-[480px] rounded-full bg-accent/20 blur-[150px]" />
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Start hiring
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
              Tell us who you need.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-dark-muted">
              Fill in the role and timeline — we&apos;ll follow up with next steps, or a straight answer if it&apos;s
              not a fit.
            </p>
            <div className="mt-10 space-y-4 text-sm text-dark-muted">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Follow-up by email
              </div>
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                No obligation, no recruiter fees to browse
              </div>
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Direct intro to the engineer, not a résumé stack
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              action={siteConfig.formEndpoint}
              method="POST"
              className="flex flex-col gap-5"
            >
              <p className="text-sm text-dark-muted">Use a general role description. Do not share resumes or private records. <a className="text-accent underline" href="/privacy">Privacy notice</a></p>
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
                    className="min-h-[44px] rounded-card border border-dark-line bg-dark-card px-4 py-3 text-sm text-dark-ink placeholder:text-dark-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="min-h-[44px] rounded-card border border-dark-line bg-dark-card px-4 py-3 text-sm text-dark-ink placeholder:text-dark-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="role_needed" className="text-sm font-medium">
                    Role needed
                  </label>
                  <select
                    id="role_needed"
                    name="role_needed"
                    className="min-h-[44px] rounded-card border border-dark-line bg-dark-card px-4 py-3 text-sm text-dark-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                  >
                    <option value="">Select a role</option>
                    {roles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="engagement_type" className="text-sm font-medium">
                    Engagement type
                  </label>
                  <select
                    id="engagement_type"
                    name="engagement_type"
                    className="min-h-[44px] rounded-card border border-dark-line bg-dark-card px-4 py-3 text-sm text-dark-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                  >
                    <option value="">Select an engagement type</option>
                    {engagementTypes.map((t) => (
                      <option key={t.name} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="details" className="text-sm font-medium">
                  What are you looking to build or support?
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  className="rounded-card border border-dark-line bg-dark-card px-4 py-3 text-sm text-dark-ink placeholder:text-dark-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                  placeholder="A few sentences about the role, the project, or the gap you're filling…"
                />
              </div>

              <button
                type="submit"
                className="mt-1 inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-pill bg-accent px-8 py-3.5 text-sm font-semibold text-surface transition-colors hover:bg-accent-strong"
              >
                Send request
                <ArrowRight size={16} aria-hidden />
              </button>
              <p className="text-xs text-dark-muted">
                Or email us directly at{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="underline hover:text-dark-ink"
                >
                  {siteConfig.contactEmail}
                </a>
                .
              </p>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Hiring questions we hear a lot.
              </h2>
            </Reveal>
            <div>
              {faqs.map((faq, i) => (
                <Reveal key={faq.question} delay={i * 0.04}>
                  <details className="group border-t border-line py-5 last:border-b">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <Plus
                        size={20}
                        className="shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                        aria-hidden
                      />
                    </summary>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                      {faq.answer}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import AuditButton from "@/components/AuditButton";
import Reveal from "@/components/Reveal";
import { industries } from "@/lib/industries";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import { itemListJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = pageMetadata({
  path: "/industries",
  title: "Technology for Businesses, Nonprofits & Partners | Logixyn",
  description:
    "Explore how businesses, nonprofits and technology partners can use automation for intake, scheduling and reporting.",
});

const faqs = [
  {
    q: "Which industries are Logixyn's services designed for?",
    a: "Our services are designed for home and field services, property management, professional offices, salons and personal services, nonprofits and schools, and technology partners.",
  },
  {
    q: "What kinds of work can Logixyn take on for an industry team?",
    a: "Common starting points are intake for routine requests, scheduling and reminders, follow-ups, reporting, workflow automation, and custom software or integrations.",
  },
  {
    q: "What if our industry is not listed?",
    a: "If your team spends hours on calls, email, scheduling or follow-ups, describe the task and we can discuss where software or automation might help.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/industries" />
      <JsonLd data={itemListJsonLd(industries.map((ind) => ({ name: ind.name, path: `/industries#${ind.id}` })))} />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line py-section">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="animate-orb absolute -top-32 right-[8%] h-[400px] w-[400px] rounded-full bg-accent/15 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Industries
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Who we serve
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Logixyn is a Charlotte, NC technology solutions company that helps businesses, nonprofits, schools and technology partners with intake, scheduling, follow-up and reporting. The work can include voice and chat intake, workflow automation, custom software and integrations, shaped around how each team already handles requests.
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Appointment-based teams can compare an <Link href="/blog/receptionist-options" className="text-accent underline">AI receptionist or answering service</Link> and review <Link href="/ai-receptionist/salons-barbershops" className="text-accent underline">salon and barbershop intake</Link>.
            </p>
          </Reveal>

          {/* Quick-jump */}
          <Reveal delay={0.1}>
            <nav aria-label="Industries" className="mt-10 flex flex-wrap gap-2">
              {industries.map((ind) => (
                <a
                  key={ind.id}
                  href={`#${ind.id}`}
                  className="rounded-pill border border-line px-4 py-2 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {ind.name}
                </a>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* Industry detail cards */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6">
          {industries.map((ind, i) => (
            <Reveal key={ind.id} id={ind.id}>
              <div className="scroll-mt-24 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-card border border-line bg-surface-muted text-accent">
                    <ind.icon size={26} strokeWidth={1.75} aria-hidden />
                  </div>
                  <h2 className="mt-6 font-heading text-2xl font-bold sm:text-3xl">
                    {ind.name}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-accent">
                    {ind.oneLiner}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-muted">
                    {ind.body}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <AuditButton variant="outline" />
                    <Link href={ind.link.href} className="text-sm font-semibold text-accent hover:underline">
                      {ind.link.label} →
                    </Link>
                  </div>
                </div>
                <div className="rounded-card border border-line bg-surface-muted p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Where technology helps
                  </p>
                  <ul className="mt-5 space-y-3">
                    {ind.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-3">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-accent"
                          strokeWidth={2}
                          aria-hidden
                        />
                        <span className="text-sm leading-relaxed text-muted">
                          {cap}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {i < industries.length - 1 && <hr className="mt-20 border-line" />}
            </Reveal>
          ))}
        </div>
      </section>

      <RelatedLinks
        title="Related pages and guides"
        links={[
          { href: "/services/workflow-automation", label: "Workflow automation for everyday operations" },
          { href: "/blog/nonprofit-intake", label: "Nonprofit intake and reporting checklist" },
          { href: "/blog/technical-work-package", label: "Scoping checklist for primes" },
          { href: "/charlotte", label: "Technology solutions in Charlotte" },
          { href: "/industries/field-service-contractors", label: "Field service operations and billing" },
          { href: "/industries/property-and-restoration", label: "Property and restoration work orders" },
          { href: "/industries/freight-and-logistics", label: "Freight dispatch-to-POD billing verification" },
        ]}
      />
      <FaqList items={faqs} title="Common questions about who we serve" />

      {/* CTA */}
      <section className="border-t border-line py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="rounded-card border border-line bg-surface-muted p-10 text-center sm:p-14">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Don&apos;t see your industry?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted">
                If your team spends hours on calls, email, scheduling, or follow-ups,
                Discuss the task with us to see where technology might help.
              </p>
              <div className="mt-8 flex justify-center">
                <AuditButton variant="accent" />
                <Link className="ml-3 inline-block py-3 text-accent" href="/partners">Explore technology partnerships</Link>
                <Link className="ml-3 inline-block py-3 text-accent" href="/government">Discuss government teaming</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

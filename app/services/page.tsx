import Capabilities from "@/components/Capabilities";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import { serviceCategories, clientPath } from "@/lib/services";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "AI Automation Services | Logixyn",
  description:
    "AI audits, AI agents and automations, custom software, websites, AI marketing & SEO, and ongoing AI partnership for small businesses and nonprofits.",
});

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">{label}</p>
      <p className="mt-2 text-base leading-relaxed text-muted">{children}</p>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/services" />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface py-section">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-50" />
          <div className="animate-orb absolute -top-32 right-[10%] h-[400px] w-[400px] rounded-full bg-accent/15 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Services
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
              AI automation, custom software and systems integration
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Six ways we help, all on one simple path: we find where AI saves you
              time, build it, and keep it running.
            </p>
            <div className="mt-8">
              <AuditButton />
            </div>
          </Reveal>
        </div>
      </section>
      <Capabilities />

      {/* Services */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="space-y-24">
            {serviceCategories.map((cat, i) => (
              <Reveal key={cat.id} id={cat.id} className="scroll-mt-24">
                <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
                  <div>
                    <span className="flex h-14 w-14 items-center justify-center rounded-card border border-line bg-surface-muted text-accent">
                      <cat.icon size={26} strokeWidth={1.75} aria-hidden />
                    </span>
                    <p className="mt-6 text-sm font-semibold text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-1 font-heading text-2xl font-bold sm:text-3xl">
                      {cat.title}
                    </h2>
                    <div className="mt-6 space-y-6">
                      <Block label="Who it's for">{cat.who}</Block>
                      <Block label="The problem">{cat.problem}</Block>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                      What you get
                    </p>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {cat.offerings.map((o) => (
                        <div
                          key={o.name}
                          className="rounded-card border border-line bg-surface-muted p-5"
                        >
                          <div className="flex items-start gap-3">
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-accent"
                              strokeWidth={2}
                              aria-hidden
                            />
                            <div>
                              <h3 className="font-heading text-sm font-semibold leading-snug">
                                {o.name}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-muted">
                                {o.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 rounded-card border border-line p-5">
                      <Block label="What happens next">{cat.next}</Block>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <AuditButton href={"/contact?topic="+cat.id} variant="outline" />
                      {cat.id === "implementation" && (
                        <Link className="text-sm font-semibold text-accent hover:underline" href="/solutions">Explore Logixyn solutions</Link>
                      )}
                      {cat.id === "partnership" && (
                        <Link className="text-sm font-semibold text-accent hover:underline" href="/ai-partnership">Explore ongoing AI support</Link>
                      )}
                    </div>
                  </div>
                </div>
                {i < serviceCategories.length - 1 && <hr className="mt-24 border-line" />}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* One simple path */}
      <section className="border-y border-band-line bg-band-bg py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              How we work together
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
              How we work together
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2">
            {clientPath.map((p, i) => (
              <li key={p.step} className="min-w-0">
                <Reveal delay={i * 0.06} className="relative flex h-full flex-col rounded-card border border-band-line bg-band-card p-7">
                  <span className="text-sm font-semibold text-accent">Step {i + 1}</span>
                  <h3 className="mt-2 flex items-center gap-2 font-heading text-xl font-semibold">
                    {p.step}
                    {i < clientPath.length - 1 && (
                      <ArrowRight size={16} className="text-muted" aria-hidden />
                    )}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="rounded-card border border-line bg-surface-muted p-10 text-center sm:p-16">
              <h2 className="font-heading text-2xl font-bold sm:text-4xl">
                Not sure which service fits? Start with a consultation.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
                30 minutes, one repetitive task, no obligation.
              </p>
              <div className="mt-8 flex justify-center">
                <AuditButton variant="accent" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

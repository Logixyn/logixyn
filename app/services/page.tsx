import Capabilities from "@/components/Capabilities";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import { serviceCategories, clientPath } from "@/lib/services";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import { itemListJsonLd } from "@/lib/json-ld";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Custom Software, Automation & Integration | Logixyn",
  description:
    "Custom software, workflow automation, systems integration, websites and search visibility for businesses, nonprofits and partners.",
});

const serviceFaqs = [
  {
    q: "Which services does Logixyn offer?",
    a: "Custom software and systems integration, workflow automation, AI agents and voice intake, websites and portals, and search visibility work. Ongoing support is available under a separate agreement.",
  },
  {
    q: "Do we have to start with automation?",
    a: "No. Some projects begin with a website, a portal or connecting two existing systems. We recommend a starting point after we understand the task.",
  },
  {
    q: "How do you scope a first project?",
    a: "We pick one complete path, such as a request moving from intake to a staff owner. Scope, milestones and pricing are agreed before implementation.",
  },
  {
    q: "Can you work with organizations outside Charlotte?",
    a: "Yes. Logixyn is based in Charlotte and can deliver remotely, subject to project requirements.",
  },
];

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
      <JsonLd
        data={itemListJsonLd([
          { name: "AI agents and voice automation", path: "/services/ai-agents" },
          { name: "Workflow automation for everyday operations", path: "/services/workflow-automation" },
          { name: "Custom software, APIs and systems integration", path: "/services/software-integration" },
          { name: "Websites, portals and digital experiences", path: "/services/websites" },
          { name: "Search visibility and local SEO", path: "/services/marketing-seo" },
        ])}
      />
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
              Custom software, workflow automation and systems integration
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Logixyn helps businesses, nonprofits and partners with custom software,
              workflow automation, systems integration, websites and search visibility.
              Start with one task, then review the matching service page.
            </p>
            <div className="mt-8">
              <AuditButton href="/contact" label="Discuss Your Project" />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-section sm:px-6">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl">
            Software, automation, integration, websites and search visibility
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
            Logixyn is a Charlotte technology company that builds custom software, connects existing systems and automates repeatable work. AI agents are used where they fit. Buyers can start with a website, a connector or a single workflow, then review the matching service page before a project conversation.
          </p>
        </Reveal>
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

      <RelatedLinks
        title="Explore services, locations and guides"
        intro="Each live service page describes one offering. Charlotte delivery, nonprofit work, solutions and practical guides sit alongside those pages."
        links={[
          { href: "/services/ai-agents", label: "AI agents and voice automation" },
          { href: "/services/workflow-automation", label: "Workflow automation" },
          { href: "/services/software-integration", label: "Custom software and systems integration" },
          { href: "/services/websites", label: "Websites, portals and digital experiences" },
          { href: "/services/marketing-seo", label: "Search visibility and local SEO" },
          { href: "/charlotte", label: "Charlotte technology services" },
          { href: "/nonprofits", label: "Nonprofit and school technology" },
          { href: "/solutions", label: "Logixyn solutions" },
          { href: "/solutions/digital", label: "Logixyn Digital websites and portals" },
          { href: "/solutions/workflow", label: "Logixyn Workflow" },
          { href: "/solutions/connect", label: "Logixyn Connect" },
          { href: "/solutions/intelligence", label: "Logixyn Intelligence" },
          { href: "/solutions/communications", label: "Logixyn Communications" },
          { href: "/solutions/voice-ai", label: "Logixyn Voice AI" },
          { href: "/solutions/managed-ai", label: "Logixyn Managed AI" },
          { href: "/ai-receptionist/salons-barbershops", label: "AI receptionist for salons and barbershops" },
          { href: "/blog", label: "Insights and practical guides" },
          { href: "/blog/scope-api-connector", label: "How to scope an API connector" },
          { href: "/blog/integration-handoff", label: "Who owns an integration after launch?" },
          { href: "/blog/first-workflow", label: "Which workflow should you automate first?" },
          { href: "/portfolio", label: "Case studies" },
          { href: "/contact", label: "Discuss Your Project" },
        ]}
      />
      <FaqList items={serviceFaqs} title="Questions buyers ask about our services" />

      {/* CTA */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="rounded-card border border-line bg-surface-muted p-10 text-center sm:p-16">
              <h2 className="font-heading text-2xl font-bold sm:text-4xl">
                Not sure which service fits? Start with a conversation.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
                Share one task, the tools involved and any timing constraints.
              </p>
              <div className="mt-8 flex justify-center">
                <AuditButton href="/contact" label="Discuss Your Project" variant="accent" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

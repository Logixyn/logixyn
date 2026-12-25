import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Bot, Route, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Logixyn | Founder & Technology Services",
  description:
    "A practical technology partner built around real operations. Why we started Logixyn and how we're different.",
});

const differences = [
  {
    icon: Bot,
    title: "Try the site assistant.",
    description: "Ask Logi a general question, then confirm your project details with a person.",
  },
  {
    icon: Route,
    title: "One partner, start to finish.",
    description: "Plan, build, launch, and support, without stitching vendors together.",
  },
  {
    icon: MapPin,
    title: "Charlotte-based and accountable.",
    description: "Based in Charlotte, North Carolina, with project schedules agreed across time zones.",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/about" />
      {/* Hero + mission */}
      <section className="relative overflow-hidden border-b border-line py-section">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="animate-orb absolute -top-24 left-[5%] h-[400px] w-[400px] rounded-full bg-accent/15 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              About
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
              A practical technology partner built around real operations.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Logixyn is a U.S.-based AI automation and technology solutions company. We help businesses, nonprofits and mission-driven organizations modernize operations through intelligent agents, custom software, systems integration and workflow automation. Remote project delivery is available worldwide, subject to project requirements.
            </p>
            <div className="mt-9">
              <AuditButton variant="accent" />
              <Link className="ml-3 text-accent" href="/security">Security &amp; responsible AI</Link>
              <Link className="ml-3 text-accent" href="/partners">Technology partners</Link>
              <Link className="ml-3 text-accent" href="/government">Government &amp; teaming</Link>
              <Link className="ml-3 text-accent" href="/charlotte">Charlotte services</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How we're different */}
      <section className="border-b border-band-line bg-band-bg py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              How we&apos;re different
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {differences.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-band-line bg-band-card p-7">
                  <d.icon size={24} className="text-accent" strokeWidth={1.75} aria-hidden />
                  <h2 className="mt-5 font-heading text-lg font-semibold">{d.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder note */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-[280px_1fr] lg:gap-16">
              <div>
                <h2 className="font-heading text-3xl font-bold">Andrew Seale</h2>
                <p className="mt-2 font-semibold text-accent">Founder | Logixyn LLC</p>
              </div>
              <div className="border-l-2 border-accent pl-6 text-lg leading-relaxed text-muted">
                <p>Andrew brings experience in computer information systems, enterprise software implementation, database management, systems integration and business process automation.</p>
                <p className="mt-4">He founded Logixyn to help organizations connect the tools they already use, reduce repetitive work and build systems that can grow with them. Local delivery starts from <Link className="text-accent underline" href="/charlotte">Charlotte</Link>. Related technical notes include <Link className="text-accent underline" href="/blog/agent-review">how to test an AI agent before it acts</Link> and <Link className="text-accent underline" href="/blog/technical-work-package">how a prime can define an automation work package</Link>.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="text-2xl font-bold">Services, solutions and local pages</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          Review <Link className="text-accent underline" href="/services/software-integration">custom software and systems integration</Link>, <Link className="text-accent underline" href="/services/marketing-seo">search visibility and local SEO</Link>, <Link className="text-accent underline" href="/solutions/digital">Logixyn Digital</Link>, <Link className="text-accent underline" href="/portfolio">case studies</Link> and <Link className="text-accent underline" href="/charlotte">Charlotte technology services</Link> before you <Link className="text-accent underline" href="/contact">Discuss Your Project</Link>.
        </p>
      </section>

      {/* CTA */}
      <section className="pb-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="rounded-card border border-line bg-surface-muted p-10 text-center sm:p-14">
              <h2 className="font-heading text-2xl font-bold sm:text-4xl">
                See where AI fits in your business.
              </h2>
              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
                30 minutes, one repetitive task, no obligation.
              </p>
              <div className="mt-7 flex justify-center">
                <AuditButton variant="accent" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

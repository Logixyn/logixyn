import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import CaseIllustration from "@/components/CaseIllustration";
import { caseStudies } from "@/lib/case-studies";
import CapabilityTable from "@/components/page/CapabilityTable";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { portfolioPageGraphJsonLd } from "@/lib/json-ld";

const opening =
  "Logixyn portfolio pages show selected technology work in automation, software and digital experiences. Each demonstration uses sample data and is labeled as an illustration, not client performance. Client and partner details stay confidential, and relevant documentation, demonstrations or references may be shared privately during a qualified discussion.";

const faqs = [
  {
    q: "Are the portfolio demonstrations client results?",
    a: "No. Each demonstration is labeled as an illustrative product demonstration with sample data, not client performance.",
  },
  {
    q: "Can Logixyn share client references?",
    a: "Client and partner confidentiality is protected. With permission, relevant documentation, demonstrations and references may be shared privately during qualified discussions.",
  },
  {
    q: "What kinds of work are shown?",
    a: "The page shows a voice and customer intake platform, a communications and workflow automation inbox, a field services website, and an educational organization website.",
  },
  {
    q: "How do I discuss a similar project?",
    a: "Use Discuss Your Project on the contact page.",
  },
];

const relatedBySlug: Record<string, { href: string; label: string }[]> = {
  "ai-receptionist": [
    { href: "/solutions/voice-ai", label: "Logixyn Voice AI" },
    { href: "/blog/charlotte-service-business-intake-and-scheduling-automation", label: "Charlotte service business intake and scheduling automation" },
  ],
  "email-automation": [
    { href: "/services/ai-agents", label: "AI agents and voice automation" },
    { href: "/blog/workflow-automation-vs-hiring-ops-admin", label: "Workflow automation vs. hiring another ops admin" },
  ],
  "service-brand-site": [
    { href: "/services/websites", label: "Websites, portals and digital experiences" },
    { href: "/blog/replacing-legacy-access-and-excel-ops-trackers", label: "Replacing legacy Access and Excel ops trackers" },
    { href: "/blog/quickbooks-field-service-integration-charlotte", label: "Connecting field service dispatch to QuickBooks" },
  ],
  "charter-school-website": [
    { href: "/services/websites", label: "Websites, portals and digital experiences" },
    { href: "/nonprofits", label: "Nonprofit and school technology" },
    { href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte", label: "Volunteer intake, program attendance, and board-ready reporting" },
    { href: "/nonprofits/multi-program-grant-compliance-tracking-charlotte", label: "Multi-program grant compliance and funder reporting" },
  ],
};

export const metadata: Metadata = pageMetadata({
  path: "/portfolio",
  title: "Selected Technology Work | Logixyn",
  description:
    "Selected technology work by Logixyn, including AI receptionist and email automation projects and websites.",
});

export default function PortfolioPage() {
  return (
    <>
    <JsonLd data={portfolioPageGraphJsonLd(faqs)} />
    <section className="mx-auto max-w-6xl px-4 py-section sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Case Studies
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold sm:text-6xl">
          Selected technology work: automation, software &amp; digital solutions.
        </h1>
        <p className="answer-first mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {opening}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          <Link href="/contact?topic=references" className="text-accent underline">Request relevant project examples</Link> or <Link className="text-accent underline" href="/contact?intent=partner">discuss a technology partnership</Link>. <Link href="/contact?intent=teaming" className="text-accent underline">Discuss teaming</Link> or <Link className="text-accent underline" href="/contact?intent=teaming&topic=capabilities">request a capability statement</Link>.
        </p>
      </Reveal>

      <CapabilityTable
        embedded
        label="Portfolio case studies and related pages"
        headers={["Case study", "What the demonstration shows", "Related page"]}
        rows={[
          [
            "Intelligent voice and customer intake platform",
            "Configurable intake, scheduling requests, and human handoff",
            { href: "/solutions/voice-ai", label: "Logixyn Voice AI" },
          ],
          [
            "Communications and workflow automation",
            "Routine inbox questions checked against a schedule, with exceptions flagged for staff",
            { href: "/services/ai-agents", label: "AI agents and voice automation" },
          ],
          [
            "Digital experience for a field services business",
            "Service descriptions and a way to request a quote",
            { href: "/services/websites", label: "Websites, portals and digital experiences" },
          ],
          [
            "Digital experience for an educational organization",
            "Families finding program information and contacting the school",
            { href: "/services/websites", label: "Websites, portals and digital experiences" },
          ],
        ]}
      />
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
        Each card remains an illustrative product demonstration with sample data, not client performance.
      </p>

      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((cs, i) => (
          <Reveal key={cs.slug} delay={i * 0.08} className="h-full min-w-0">
            <div className="flex h-full flex-col">
              <Link
                href={`/portfolio/${cs.slug}`}
                className="group flex h-full flex-col rounded-card border border-line bg-surface-muted p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <CaseIllustration slug={cs.slug} />
                <div className="mt-5 flex flex-wrap gap-2">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pill border border-line px-3 py-1 text-xs font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-4 font-heading text-xl font-semibold">
                  {cs.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {cs.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:text-accent">
                  Read the case study
                  <ArrowUpRight size={15} aria-hidden />
                </span>
              </Link>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-accent">
                {(relatedBySlug[cs.slug] ?? []).map((link) => (
                  <li key={`${link.label}|${link.href}`}>
                    <Link className="underline underline-offset-4" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <RelatedLinks
      title="Related pages"
      links={[
        { href: "/resources", label: "Worksheets and planning guides" },
        { href: "/charlotte", label: "Technology solutions in Charlotte" },
        { href: "/contact", label: "Discuss Your Project" },
      ]}
    />

    <FaqList items={faqs} title="Questions about selected technology work" includeJsonLd={false} />

    <section className="mx-auto max-w-6xl px-4 pb-section sm:px-6">
      <Reveal delay={0.2}>
        <div className="rounded-card border border-line bg-surface-muted p-10 text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Have a similar project in mind?
          </h2>
          <Link
            href="/contact?topic=case-studies"
            className="mt-6 inline-flex items-center gap-2 rounded-pill bg-accent px-8 py-4 text-sm font-semibold text-surface transition-all hover:-translate-y-0.5 hover:bg-accent-strong"
          >
            Discuss Your Project
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Reveal>
    </section>
    </>
  );
}

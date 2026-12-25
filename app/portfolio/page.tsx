import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import CaseIllustration from "@/components/CaseIllustration";
import { caseStudies } from "@/lib/case-studies";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";


export const metadata: Metadata = pageMetadata({
  path: "/portfolio",
  title: "Selected Technology Work | Logixyn",
  description:
    "Selected technology work by Logixyn, including AI receptionist and email automation projects and websites.",
});

export default function PortfolioPage() {
  return (
    <>
    <BreadcrumbJsonLd path="/portfolio" />
    <section className="mx-auto max-w-6xl px-4 py-section sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Case Studies
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold sm:text-6xl">
          Selected technology work: automation, software &amp; digital solutions.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          We protect client and partner confidentiality. With permission, relevant documentation, demonstrations and references may be shared privately during qualified discussions. <Link href="/contact?topic=references" className="text-accent underline">Request relevant project examples</Link> or <Link className="text-accent underline" href="/contact?intent=partner">discuss a technology partnership</Link>. <Link href="/contact?intent=teaming" className="text-accent underline">Discuss teaming</Link> or <Link className="text-accent underline" href="/contact?intent=teaming&topic=capabilities">request a capability statement</Link>.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((cs, i) => (
          <Reveal key={cs.slug} delay={i * 0.08} className="h-full min-w-0">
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
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-20 rounded-card border border-line bg-surface-muted p-10 text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Have a similar project in mind?
          </h2>
          <Link
            href="/contact?topic=case-studies"
            className="mt-6 inline-flex items-center gap-2 rounded-pill bg-accent px-8 py-4 text-sm font-semibold text-surface transition-all hover:-translate-y-0.5 hover:bg-accent-strong"
          >
            Discuss a Similar Project
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Reveal>
    </section>
    </>
  );
}

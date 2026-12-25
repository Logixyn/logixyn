"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/Reveal";
import CaseIllustration from "@/components/CaseIllustration";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";

/*
 * Deep-dark portfolio section: one stacked list at every width, so the
 * content renders once.
 * Use only fictional data in the example panels.
 */

function Visual({ cs }: { cs: CaseStudy }) {
  return (
    <CaseIllustration slug={cs.slug} />
  );
}

function Details({ cs }: { cs: CaseStudy }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {cs.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-pill border border-dark-line px-3 py-1 text-xs font-medium text-dark-muted"
          >
            {tag}
          </span>
        ))}
      </div>
      <h3 className="mt-5 font-heading text-2xl font-bold sm:text-3xl">{cs.title}</h3>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-dark-muted">
        {cs.summary}
      </p>
      {cs.stat && (<div className="mt-7 flex items-baseline gap-3 border-l-2 border-accent pl-4">
        <span className="font-heading text-3xl font-bold text-accent">
          {cs.stat.value}
        </span>
        <span className="text-sm text-dark-muted">{cs.stat.label}</span>
      </div>)}
      <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:text-accent">
        View case study
        <ArrowUpRight size={16} aria-hidden />
      </span>
    </div>
  );
}

function Heading() {
  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        Selected work
      </p>
      <h2 className="mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">
        Voice, inbox and web projects.
      </h2>
    </>
  );
}

export default function CaseStudies() {
  return (
    <section id="portfolio" className="bg-dark-bg text-dark-ink">
      <div className="mx-auto max-w-6xl px-4 py-section-lg sm:px-6">
        <Reveal>
          <Heading />
        </Reveal>
        <div className="mt-16 flex flex-col gap-16 lg:gap-24">
          {caseStudies.map((item) => (
            <Reveal key={item.slug}>
              <Link
                href={`/portfolio/${item.slug}`}
                className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <Visual cs={item} />
                <Details cs={item} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

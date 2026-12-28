import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import CaseIllustration from "@/components/CaseIllustration";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";


type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case study" };
  return pageMetadata({
    path: `/portfolio/${cs.slug}`,
    title: `${cs.title} | Logixyn`,
    description: cs.summary,
  });
}

const sections = [
  { key: "problem", label: "Challenge" },
  { key: "role", label: "Logixyn’s role" },
  { key: "approach", label: "Solution and delivered work" },
  { key: "result", label: "Demonstrated functionality" },
] as const;

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <>
    <BreadcrumbJsonLd path={`/portfolio/${cs.slug}`} />
    <article className="mx-auto max-w-4xl px-4 py-section sm:px-6">
      <Reveal>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={15} aria-hidden />
          All work
        </Link>

        <div className="mt-8 flex flex-wrap gap-2">
          {cs.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-pill border border-line px-3 py-1 text-xs font-medium text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mt-5 text-4xl font-bold sm:text-5xl">{cs.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          {cs.summary}
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <CaseIllustration slug={cs.slug} />
      </Reveal>

      {(cs.stat || cs.stack.length > 0) && (<Reveal delay={0.15}>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 rounded-card border border-line bg-surface-muted px-7 py-6">
          {cs.stat && (<div className="flex items-baseline gap-3">
            <span className="font-heading text-3xl font-bold text-accent">
              {cs.stat.value}
            </span>
            <span className="text-sm text-muted">{cs.stat.label}</span>
          </div>)}
          {cs.stack.length > 0 && <div className="flex flex-wrap gap-2">
            {cs.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-pill bg-accent-soft px-3 py-1 text-xs font-semibold text-accent"
              >
                {tech}
              </span>
            ))}
          </div>}
        </div>
      </Reveal>)}

      <div className="mt-16 flex flex-col gap-14">
        {sections.filter(({ key }) => cs[key]).map((section, i) => (
          <Reveal key={section.key} delay={i * 0.05}>
            <section>
              <h2 className="flex items-center gap-4 font-heading text-2xl font-bold">
                <span className="text-accent/50">{`0${i + 1}`}</span>
                {section.label}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
                {cs[section.key]}
              </p>
            </section>
          </Reveal>
        ))}
        <Reveal>
          <section>
            <h2 className="font-heading text-2xl font-bold">{cs.steps.heading}</h2>
            {cs.steps.intro ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{cs.steps.intro}</p> : null}
            <ol className="mt-4 max-w-3xl list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted marker:text-accent">
              {cs.steps.items.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </section>
        </Reveal>
        <Reveal>
          <section>
            <h2 className="font-heading text-2xl font-bold">{cs.people.heading}</h2>
            <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-6 text-base leading-relaxed text-muted marker:text-accent">
              {cs.people.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </Reveal>
        <Reveal>
          <section>
            <h2 className="font-heading text-2xl font-bold">What is a demonstration</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{cs.demonstration}</p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
              {cs.service.lead}
              <Link className="text-accent underline underline-offset-4" href={cs.service.href}>{cs.service.label}</Link>.
            </p>
          </section>
        </Reveal>
      </div>

      <div className="mt-12 flex flex-wrap gap-5 text-accent underline">
        {cs.slug === "ai-receptionist" && <Link href="/solutions/voice-ai">Explore Logixyn Voice AI</Link>}
        {cs.slug === "email-automation" && (
          <>
            <Link href="/solutions/communications">Explore Email Agent</Link>
            <Link href="/portfolio">All case studies</Link>
            <Link href="/blog/integration-handoff">Who owns an integration after launch?</Link>
            <Link href="/solutions/workflow">Logixyn Workflow</Link>
            <Link href="/contact?topic=communications">Discuss Your Project</Link>
          </>
        )}
        {cs.slug === "service-brand-site" && <Link href="/contact?topic=website">Discuss your website project</Link>}
        {cs.slug === "charter-school-website" && <Link href="/contact?intent=nonprofit">Discuss a nonprofit or education project</Link>}
      </div>
      <Reveal delay={0.1}>
        <div className="mt-20 rounded-card border border-line bg-surface-muted p-10 text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Have a similar problem?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            We&apos;ll show you where AI fits in your business in 30 minutes.
          </p>
          <Link
            href={"/contact?topic="+cs.slug}
            className="mt-6 inline-flex items-center gap-2 rounded-pill bg-accent px-8 py-4 text-sm font-semibold text-surface transition-all hover:-translate-y-0.5 hover:bg-accent-strong"
          >
            Discuss a Similar Project
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Reveal>
    </article>
    </>
  );
}

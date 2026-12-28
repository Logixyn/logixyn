import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, UserRound } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import VoiceCallButton from "@/components/VoiceCallButton";
import PageHero from "@/components/page/PageHero";
import FaqList from "@/components/page/FaqList";
import CtaBand from "@/components/page/CtaBand";
import { receptionistIndustries, getReceptionistIndustry } from "@/lib/receptionist-industries";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return receptionistIndustries.map((r) => ({ industry: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = getReceptionistIndustry((await params).industry);
  if (!r) return {};
  return pageMetadata({ path: `/ai-receptionist/${r.slug}`, title: r.metaTitle, description: r.metaDescription });
}

export default async function ReceptionistIndustryPage({ params }: Props) {
  const r = getReceptionistIndustry((await params).industry);
  if (!r) notFound();
  const auditHref = "/contact?topic=voice-ai";
  const others = receptionistIndustries.filter((o) => o.slug !== r.slug);

  return (
    <>
      <BreadcrumbJsonLd path={`/ai-receptionist/${r.slug}`} />
      <PageHero eyebrow={`Logixyn Voice AI for ${r.name.toLowerCase()}`} title={r.h1}>
        <Link className="text-sm text-accent underline" href="/industries">All industries</Link>
        <p>{r.intro}</p>
        <div className="flex flex-wrap gap-3 pt-4">
          <AuditButton href={auditHref} />
          <VoiceCallButton />
        </div>
      </PageHero>

      {/* Scenarios */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">Calls Logixyn Voice AI handles for you</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {r.scenarios.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05} className="h-full">
                <div className="h-full rounded-card border border-line bg-surface-muted p-7">
                  <h3 className="font-heading text-lg font-semibold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {r.slug === "hvac-plumbing" && (
            <p className="mt-8 max-w-3xl leading-relaxed text-muted">
              Once the visit is done, the completed job still has to reach accounting. See{" "}
              <Link href="/industries/field-service-contractors" className="text-accent underline underline-offset-4">
                operations and billing systems for field service contractors
              </Link>
              .
            </p>
          )}
        </div>
      </section>

      {/* Logixyn Voice AI vs person */}
      <section className="border-y border-band-line bg-band-bg py-section">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-card border border-band-line bg-band-card p-7">
              <h2 className="font-heading text-xl font-bold">What Logixyn Voice AI handles</h2>
              <ul className="mt-5 space-y-3">
                {r.voiceHandles.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <div className="h-full rounded-card border border-band-line bg-band-card p-7">
              <h2 className="font-heading text-xl font-bold">What goes to a person</h2>
              <ul className="mt-5 space-y-3">
                {r.goesToPerson.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                    <UserRound size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sample call */}
      <section className="py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Sample call</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">How a call sounds</h2>
            <p className="mt-4 text-muted">{r.script.setup}</p>
            <div className="mt-8 space-y-3 rounded-card border border-line bg-surface-muted p-6">
              {r.script.lines.map((l, i) => (
                <div key={i} className={`flex ${l.who === "Logixyn Voice AI" ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-[85%] rounded-card px-4 py-3 text-sm leading-relaxed ${
                      l.who === "Logixyn Voice AI" ? "bg-surface text-ink" : "bg-accent/15 text-ink"
                    }`}
                  >
                    <span className="mb-1 block text-xs font-semibold text-accent">{l.who}</span>
                    {l.text}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs font-semibold text-accent">
                {r.script.outcome.map((o) => (
                  <span key={o}>✓ {o}</span>
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs text-muted">Example conversation. Names and details are made up.</p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-wrap gap-6 px-5 text-accent">
        <Link href="/solutions/voice-ai">AI receptionist for Charlotte businesses</Link>
        <Link href={r.slug === "property-management" ? "/portfolio/email-automation" : "/portfolio/ai-receptionist"}>Related case study</Link>
        <Link href={"/contact?topic=" + r.slug}>{r.slug === "property-management" ? "Discuss a property workflow" : r.slug === "salons-barbershops" ? "Explore salon booking automation" : r.slug === "professional-offices" ? "Discuss professional intake" : "Discuss service intake"}</Link>
      </div>
      <FaqList items={r.faqs} title={`${r.name}: common questions`} />

      <section className="pb-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm text-muted">
            Logixyn Voice AI for other industries:{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                <Link href={`/ai-receptionist/${o.slug}`} className="text-ink underline-offset-4 hover:text-accent hover:underline">
                  {o.name}
                </Link>
                {i < others.length - 1 ? " · " : ""}
              </span>
            ))}
            {" · "}
            <Link href="/solutions" className="text-ink underline-offset-4 hover:text-accent hover:underline">
              All solutions
            </Link>
          </p>
        </div>
      </section>

      <CtaBand auditHref={auditHref} title="See what Logixyn Voice AI would handle for you." voice />
    </>
  );
}

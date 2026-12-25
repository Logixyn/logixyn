import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { techCategories } from "@/lib/technologies";
import { siteConfig } from "@/lib/site-config";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/technologies",
  title: "Technologies | Logixyn",
  description:
    "Technologies Logixyn can draw on for software, integration and automation projects.",
  noindex: true,
});

export default function TechnologiesPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/technologies" />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line py-section">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="animate-orb absolute -top-32 right-[8%] h-[400px] w-[400px] rounded-full bg-accent/15 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Technologies
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Technologies we can draw on.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              We choose tools to fit each project, so no project uses everything
              here. Treat this as a list of options to discuss, not a claim of
              certification or partnership.
            </p>
          </Reveal>

          {/* Quick-jump nav */}
          <Reveal delay={0.1}>
            <nav aria-label="Technology categories" className="mt-10 flex flex-wrap gap-2">
              {techCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="rounded-pill border border-line px-4 py-2 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {cat.name}
                </a>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6">
          {techCategories.map((cat, i) => (
            <Reveal key={cat.id} id={cat.id}>
              <div className="scroll-mt-24">
                <div className="mb-8">
                  <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                    {cat.name}
                  </h2>
                  <p className="mt-2 text-base text-muted">{cat.blurb}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.groups.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-card border border-line bg-surface-muted p-5"
                    >
                      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                        {group.label}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-pill border border-line px-3 py-1 text-sm text-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {i < techCategories.length - 1 && (
                <hr className="mt-20 border-line" />
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="rounded-card border border-line bg-surface-muted p-10 text-center sm:p-14">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Don&apos;t see your stack here?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted">
                We pick technology based on what your project needs. If you&apos;re
                working with something not on this list, tell us about it and
                we&apos;ll say honestly whether we&apos;re a fit.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href={siteConfig.bookCallUrl}
                  className="inline-flex items-center gap-2 rounded-pill bg-accent px-8 py-4 text-sm font-semibold text-surface transition-all hover:-translate-y-0.5 hover:bg-accent-strong"
                >
                  Book a free call
                  <ArrowRight size={16} aria-hidden />
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-pill border border-line px-8 py-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  View our services
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

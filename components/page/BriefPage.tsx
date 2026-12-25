import type { ReactNode } from "react";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import FaqList, { type FaqItem } from "./FaqList";
import PageHero from "./PageHero";

export default function BriefPage({
  content,
  path,
  opening,
  openingClassName,
  beforeBody,
  afterBody,
  faqs,
  faqTitle,
  includeJsonLd = true,
}: {
  content: string[];
  path?: string;
  /** Replaces the short intro on the page; the intro still serves as the meta description. */
  opening?: string;
  openingClassName?: string;
  beforeBody?: ReactNode;
  afterBody?: ReactNode;
  faqs?: FaqItem[];
  faqTitle?: string;
  includeJsonLd?: boolean;
}) {
  const [category, title, intro, ...items] = content;
  const sections = items.filter(item => !item.includes("|/") && !item.includes("|mailto:"));
  const links = items.filter(item => !sections.includes(item));
  return (
    <>
      {includeJsonLd && path ? <BreadcrumbJsonLd path={path} /> : null}
      <PageHero eyebrow={category} title={title}>
        {category === "Capabilities" && <Link href="/services" className="text-sm text-accent underline">All capabilities</Link>}
        {category === "AI products" && <Link href="/solutions" className="text-sm text-accent underline">All solutions</Link>}
        <p className={openingClassName}>{opening ?? intro}</p>
        {category === "Inside Logixyn" && <p className="text-sm text-muted">Updated December 22, 2026</p>}
        <Link className="mt-4 inline-block rounded-pill bg-accent px-6 py-3 text-base font-semibold text-surface" href={links[0].split("|")[1]}>{links[0].split("|")[0]}</Link>
      </PageHero>
      <div className="mx-auto max-w-5xl px-5 pb-24">
        {beforeBody}
        <div className={`grid gap-6 sm:grid-cols-2${beforeBody ? " mt-10" : ""}`}>
          {sections.map(item => {
            const [heading, text] = item.split("|");
            return <section key={heading} className="rounded-card border border-line bg-surface-muted p-7">
              <h2 className="text-xl font-semibold">{heading}</h2>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </section>;
          })}
        </div>
        {afterBody}
        <section aria-label="Related information" className="mt-10 flex flex-wrap gap-6 text-accent">
          {links.map(item => {
            const [label, href] = item.split("|");
            return <Link key={href} className="underline underline-offset-4" href={href}>{label}</Link>;
          })}
        </section>
      </div>
      {faqs ? <FaqList items={faqs} title={faqTitle} includeJsonLd={includeJsonLd} /> : null}
    </>
  );
}

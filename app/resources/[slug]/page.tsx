import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/page/CtaBand";
import GuideBody from "@/components/guides/GuideBody";
import JsonLd from "@/components/seo/JsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { articleJsonLd, faqJsonLd } from "@/lib/json-ld";
import { resources, getResource, formatResourceDate } from "@/lib/resources";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = getResource((await params).slug);
  if (!r) return {};
  return pageMetadata({
    path: `/resources/${r.slug}`,
    title: r.metaTitle,
    description: r.description,
    publishedTime: r.date,
  });
}

export default async function ResourceGuidePage({ params }: Props) {
  const r = getResource((await params).slug);
  if (!r) notFound();
  const path = `/resources/${r.slug}`;
  return (
    <>
      <BreadcrumbJsonLd path={path} />
      <article className="mx-auto max-w-3xl px-4 py-section sm:px-6">
        <Link href="/resources" className="text-sm text-muted hover:text-accent">← All resources</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-muted">
          Logixyn &middot; <time dateTime={r.date}>{formatResourceDate(r.date)}</time>
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{r.title}</h1>
        <GuideBody blocks={r.body} />
        <JsonLd data={articleJsonLd({ path, headline: r.title, description: r.description, datePublished: r.date, dateModified: r.dateModified, about: r.about })} />
        <JsonLd data={faqJsonLd(r.faq)} />
      </article>
      <div className="mx-auto max-w-3xl px-5 pb-12">
        <Link className="text-accent underline" href={r.related}>Explore the related service</Link>
      </div>
      <CtaBand title="Discuss a workflow project." />
    </>
  );
}

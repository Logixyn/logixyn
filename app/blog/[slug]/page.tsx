import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { siteConfig } from "@/lib/site-config";
import CtaBand from "@/components/page/CtaBand";
import { posts, getPost, formatDate } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ path: `/blog/${p.slug}`, title: p.metaTitle ?? `${p.title} | Logixyn`, description: p.description });
}

export default async function BlogPostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    author: { "@id": "https://logixyn.com/#organization" },
    publisher: { "@id": "https://logixyn.com/#organization" },
    mainEntityOfPage: `https://${siteConfig.domain}/blog/${p.slug}`,
  };
  return (
    <>
      <BreadcrumbJsonLd path={`/blog/${p.slug}`} />
      <article className="mx-auto max-w-3xl px-4 py-section sm:px-6">
        <Link href="/blog" className="text-sm text-muted hover:text-accent">← All posts</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-muted">
          Logixyn &middot; <time dateTime={p.date}>{formatDate(p.date)}</time>
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{p.title}</h1>
        <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted">
          {p.body.map((b, i) =>
            typeof b === "string" ? (
              <p key={i}>{b}</p>
            ) : (
              <h2 key={i} className="pt-6 font-heading text-2xl font-bold text-ink">{b.h2}</h2>
            ),
          )}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </article>
      <div className="mx-auto max-w-3xl px-5 pb-12"><Link className="text-accent underline" href={p.related}>Explore the related service</Link></div>
      <CtaBand />
    </>
  );
}

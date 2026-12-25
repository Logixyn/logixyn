import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import CtaBand from "@/components/page/CtaBand";
import { posts, formatDate } from "@/lib/blog";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "Automation & Integration Guides | Logixyn Insights",
  description:
    "Practical guides to AI agent testing, API integration, nonprofit intake and project handoff for businesses, nonprofits and technology partners.",
  // Keep out of search until there's at least one post.
  noindex: posts.length === 0,
});

export default function BlogIndex() {
  return (
    <>
      <BreadcrumbJsonLd path="/blog" />
      <PageHero eyebrow="Insights" title="Practical guides to automation and software integration">
        <p>Learn how to scope a project, test an AI agent and plan a handoff with your technical team.</p>
        <p className="pt-2 text-base"><Link href="/resources" className="text-accent underline underline-offset-4">Worksheets and planning guides</Link></p>
      </PageHero>
      <section className="py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {posts.length === 0 ? (
            <p className="text-muted">Our first posts are on the way. Check back soon.</p>
          ) : (
            <ul className="divide-y divide-line border-y border-line">
              {posts.map((p) => (
                <li key={p.slug} className="py-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold">
                    <Link href={`/blog/${p.slug}`} className="hover:text-accent">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-muted">{p.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

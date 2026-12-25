import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import CtaBand from "@/components/page/CtaBand";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { resources, formatResourceDate } from "@/lib/resources";

export const metadata: Metadata = pageMetadata({
  path: "/resources",
  title: "Worksheets and Planning Guides | Logixyn Resources",
  description:
    "Practical worksheets and planning guides for reviewing completed work, invoices and workflow automation decisions.",
});

export default function ResourcesIndex() {
  return (
    <>
      <BreadcrumbJsonLd path="/resources" />
      <PageHero eyebrow="Resources" title="Worksheets and planning guides">
        <p>Step-by-step guides for reviewing operational records and planning workflow changes.</p>
      </PageHero>
      <section className="py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <ul className="divide-y divide-line border-y border-line">
            {resources.map((r) => (
              <li key={r.slug} className="py-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  <time dateTime={r.date}>{formatResourceDate(r.date)}</time>
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold">
                  <Link href={`/resources/${r.slug}`} className="hover:text-accent">{r.title}</Link>
                </h2>
                <p className="mt-2 text-muted">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Discuss a workflow project." />
    </>
  );
}

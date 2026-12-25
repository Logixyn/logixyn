import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import CtaBand from "@/components/page/CtaBand";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ESTIMATOR_NAME, ESTIMATOR_PATH } from "@/lib/ops-leak-estimator";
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
            <li className="py-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">Free tool</p>
              <h2 className="mt-2 font-heading text-2xl font-bold">
                <Link href={ESTIMATOR_PATH} className="hover:text-accent">{ESTIMATOR_NAME}</Link>
              </h2>
              <p className="mt-2 text-muted">Use your own numbers to estimate work that may be unbilled and the time spent reconciling jobs and invoices.</p>
            </li>
            <li className="py-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">Related guide</p>
              <h2 className="mt-2 font-heading text-2xl font-bold">
                <Link href="/blog/field-service-dispatch-to-invoice-gaps" className="hover:text-accent">How Field Service Contractors Catch Unbilled Work Between Dispatch and Accounting</Link>
              </h2>
              <p className="mt-2 text-muted">Match completed dispatch jobs to posted invoices and hold exceptions for billing review.</p>
            </li>
            <li className="py-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">Related guide</p>
              <h2 className="mt-2 font-heading text-2xl font-bold">
                <Link href="/blog/nonprofit-grant-reporting-unique-participants" className="hover:text-accent">Unique Participants vs. Total Attendance: Clean Nonprofit Grant &amp; Board Reporting Without Double-Counting</Link>
              </h2>
              <p className="mt-2 text-muted">How Charlotte and NC nonprofits separate unique participants from attendance and prepare board and grant reports.</p>
            </li>
          </ul>
        </div>
      </section>
      <CtaBand title="Discuss a workflow project." />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { webApplicationJsonLd } from "@/lib/json-ld";
import { ESTIMATOR_FAQS, ESTIMATOR_NAME, ESTIMATOR_PATH, FORMULAS } from "@/lib/ops-leak-estimator";
import FaqList from "@/components/page/FaqList";
import PageHero from "@/components/page/PageHero";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import OpsLeakEstimator from "@/components/tools/OpsLeakEstimator";

const description =
  "Estimate work that may be unbilled and time spent reconciling jobs and invoices, using your own numbers. Free, with nothing sent or stored.";

export const metadata: Metadata = pageMetadata({
  path: ESTIMATOR_PATH,
  title: "Unbilled Work & Admin Time Estimator | Logixyn",
  description,
});

const linkClass = "text-accent underline underline-offset-4";

export default function EstimatorPage() {
  return (
    <>
      <BreadcrumbJsonLd path={ESTIMATOR_PATH} />
      <JsonLd data={webApplicationJsonLd({ path: ESTIMATOR_PATH, name: ESTIMATOR_NAME, description })} />
      <div className="print:hidden">
        <PageHero eyebrow="Free tool" title={ESTIMATOR_NAME}>
          <p>
            Enter your own job, invoice and time figures to see two separate estimates: work that may be unbilled, and the hours your team spends reconciling jobs and invoices.
          </p>
        </PageHero>
      </div>

      <section aria-label="Estimator" className="py-section print:py-0">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <OpsLeakEstimator />
        </div>
      </section>

      <div className="print:hidden">
        <section className="mx-auto max-w-3xl px-4 pb-section sm:px-6">
          <h2 className="text-3xl font-bold sm:text-4xl">How the math works</h2>
          <p className="mt-5 leading-relaxed text-muted">
            The two results are not added together. Each one uses only the numbers you enter.
          </p>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {FORMULAS.map(([term, formula]) => (
              <div key={term} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-6">
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="text-muted">{formula}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-16 text-3xl font-bold sm:text-4xl">Where to look next</h2>
          <p className="mt-5 leading-relaxed text-muted">
            Check the records before acting on an estimate. The <Link className={linkClass} href="/resources/job-to-invoice-reconciliation">job-to-invoice reconciliation guide</Link> shows how to compare completed jobs with posted invoices. The <Link className={linkClass} href="/blog/field-service-dispatch-to-invoice-gaps">How Field Service Contractors Catch Unbilled Work Between Dispatch and Accounting</Link> guide covers matching completed dispatch jobs to posted invoices. The <Link className={linkClass} href="/blog/workflow-automation-cost">workflow automation cost guide</Link> explains why freed time and cash savings are different. The <Link className={linkClass} href="/blog/workflow-automation-vs-hiring-ops-admin">Workflow automation vs. hiring another ops admin</Link> guide compares that cost with adding operations capacity.
          </p>
        </section>
        <FaqList items={ESTIMATOR_FAQS} title="Questions about this estimator" />
      </div>
    </>
  );
}

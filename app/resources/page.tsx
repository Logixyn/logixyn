import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import CtaBand from "@/components/page/CtaBand";
import CapabilityTable from "@/components/page/CapabilityTable";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { resourcesPageGraphJsonLd } from "@/lib/json-ld";
import { ESTIMATOR_NAME, ESTIMATOR_PATH } from "@/lib/ops-leak-estimator";
import { resources, formatResourceDate } from "@/lib/resources";

const opening =
  "Logixyn resources are worksheets and planning guides for reviewing operational records and planning workflow changes. Use the job-to-invoice reconciliation worksheet to compare completed jobs with posted invoices, and use the Unbilled Work and Admin Time Estimator to estimate unbilled work and reconciliation time from your own numbers.";

const faqs = [
  {
    q: "What is on the Logixyn resources page?",
    a: "The page lists worksheets and planning guides for reviewing operational records and planning workflow changes, including the job-to-invoice reconciliation worksheet and the Unbilled Work and Admin Time Estimator.",
  },
  {
    q: "What does the Unbilled Work and Admin Time Estimator do?",
    a: "It lets you use your own numbers to estimate work that may be unbilled and the time spent reconciling jobs and invoices.",
  },
  {
    q: "How can a nonprofit avoid double-counting participants?",
    a: "Separate unique participants from total attendance before preparing board and grant reports. The related nonprofit reporting guide explains that distinction.",
  },
  {
    q: "How do I start a workflow discussion?",
    a: "Use Discuss Your Project on the contact page and name the repetitive task you want reviewed.",
  },
];

export const metadata: Metadata = pageMetadata({
  path: "/resources",
  title: "Worksheets and Planning Guides | Logixyn Resources",
  description:
    "Practical worksheets and planning guides for reviewing completed work, invoices and workflow automation decisions.",
});

export default function ResourcesIndex() {
  return (
    <>
      <JsonLd data={resourcesPageGraphJsonLd(faqs)} />
      <PageHero eyebrow="Resources" title="Worksheets and planning guides">
        <p className="answer-first">{opening}</p>
      </PageHero>
      <CapabilityTable
        label="How to choose a Logixyn resource"
        headers={["Resource", "Use it when", "What you get"]}
        rows={[
          [
            "Job-to-invoice reconciliation worksheet",
            "Completed jobs need to be reviewed against posted invoices",
            "A status for matched rows and exceptions",
          ],
          [
            "Unbilled Work and Admin Time Estimator",
            "You want an estimate from your own numbers",
            "An estimate of unbilled work and reconciliation time",
          ],
          [
            "Field service dispatch-to-invoice guide",
            "Completed jobs may be missing from posted invoices",
            "A review path that holds exceptions for billing review",
          ],
          [
            "Nonprofit unique-participants guide",
            "A board or grant report may count attendance more than once",
            "A way to separate unique participants from total attendance",
          ],
        ]}
      />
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
      <RelatedLinks
        title="Planning guides"
        links={[
          { href: "/blog/workflow-automation-vs-hiring-ops-admin", label: "Workflow automation vs. hiring another ops admin" },
          { href: "/blog/quickbooks-field-service-integration-charlotte", label: "Connecting field service dispatch to QuickBooks" },
          { href: "/blog/replacing-legacy-access-and-excel-ops-trackers", label: "Replacing legacy Access and Excel ops trackers" },
          { href: "/blog/charlotte-service-business-intake-and-scheduling-automation", label: "Charlotte service business intake and scheduling automation" },
        ]}
      />
      <RelatedLinks
        title="Nonprofit guides"
        links={[
          { href: "/nonprofits/grant-and-impact-reporting", label: "Charlotte nonprofit intake, grant and board impact reporting" },
          { href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte", label: "Volunteer intake, program attendance, and board-ready reporting" },
          { href: "/nonprofits/multi-program-grant-compliance-tracking-charlotte", label: "Multi-program grant compliance and funder reporting" },
          { href: "/blog/nonprofit-intake", label: "Nonprofit intake and reporting checklist" },
        ]}
      />
      <RelatedLinks
        title="Commercial guides"
        links={[
          { href: "/industries/field-service-contractors", label: "Operations and billing systems for Charlotte field service contractors" },
        ]}
      />
      <FaqList items={faqs} title="Questions about Logixyn resources" includeJsonLd={false} />
      <CtaBand title="Discuss a workflow project." />
    </>
  );
}

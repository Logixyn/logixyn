import Link from "next/link";
import BriefPage from "@/components/page/BriefPage";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";
import { workflowAutomationPageGraphJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Capabilities",
  "Workflow automation for everyday operations",
  "Map how one request moves from the inbox to the person responsible for completing it.",
  "Trace a request|For example, a volunteer sign-up can start a review task, a scheduling request and a reminder. Identify which steps still need staff approval.",
  "Define exceptions|Test duplicate sign-ups, missing contact permission and schedule changes. Assign a person to reconcile anything left open.",
  "Measure the pilot|Compare staff handling time, corrections and missed handoffs with a similar week before the pilot. Include software fees when deciding whether to expand.",
  "Discuss Your Project|/contact?topic=workflow-automation",
  "Property inbox case study|/portfolio/email-automation",
  "Choose your first workflow|/blog/first-workflow",
  "How Field Service Contractors Catch Unbilled Work Between Dispatch and Accounting|/blog/field-service-dispatch-to-invoice-gaps",
  "when automation pays off versus adding an ops admin|/blog/workflow-automation-vs-hiring-ops-admin",
  "parallel-run cutover from a spreadsheet or Access tracker|/blog/replacing-legacy-access-and-excel-ops-trackers",
  "Charlotte service business intake and scheduling automation|/blog/charlotte-service-business-intake-and-scheduling-automation",
  "Business process automation|/solutions/workflow",
  "Who owns an integration after launch|/blog/integration-handoff",
  "Unbilled Work and Admin Time Estimator|/tools/ops-leak-estimator",
  "Workflow automation in Charlotte|/charlotte"
];

const opening =
  "Workflow automation at Logixyn starts by tracing how one request moves from the inbox to the person who completes it. The team identifies steps that still need staff approval, tests exceptions such as duplicates and schedule changes, and measures a pilot by handling time, corrections, and missed handoffs before deciding whether to expand.";

const faqs = [
  {
    q: "Which workflow should we automate first?",
    a: "Start with one repeatable request that has a clear finish, and identify which steps still need staff approval.",
  },
  {
    q: "How are exceptions handled?",
    a: "Test cases such as duplicate sign-ups, missing contact permission and schedule changes, and assign a person to reconcile anything left open.",
  },
  {
    q: "How do you measure a workflow automation pilot?",
    a: "Compare staff handling time, corrections and missed handoffs with a similar week before the pilot, and include software fees when deciding whether to expand.",
  },
];

export const metadata = pageMetadata({
  path: "/services/workflow-automation",
  title: "Workflow Automation Services in Charlotte | Logixyn",
  description:
    "Trace how one request moves from the inbox to the person who completes it, keep staff approval where it matters, and measure a pilot before expanding.",
});

export default function Page() {
  return (
    <>
      <JsonLd data={workflowAutomationPageGraphJsonLd(faqs)} />
      <BriefPage
        content={content}
        path="/services/workflow-automation"
        opening={opening}
        openingClassName="answer-first"
        includeJsonLd={false}
        faqs={faqs}
        faqTitle="Common questions about workflow automation"
        afterBody={
          <>
          <CapabilityTable
            embedded
            label="Workflow automation stages"
            headers={["Stage", "What happens", "What stays with a person"]}
            rows={[
              [
                "Trace a request",
                "Follow one request from the inbox to the person who completes it",
                "Decide which steps still need approval",
              ],
              [
                "Define exceptions",
                "Test duplicates, missing contact permission, and schedule changes",
                "Reconcile anything left open",
              ],
              [
                "Measure the pilot",
                "Compare handling time, corrections, and missed handoffs with a similar earlier week",
                "Decide whether to expand, including software fees",
              ],
            ]}
          />
          <p className="mt-8 max-w-3xl leading-relaxed text-muted">
            In a field service business, the request to trace is often a finished job on its way to an invoice. See{" "}
            <Link href="/industries/field-service-contractors" className="text-accent underline underline-offset-4">
              billing workflows for field service contractors
            </Link>
            .
          </p>
          </>
        }
      />
    </>
  );
}

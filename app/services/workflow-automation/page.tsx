import BriefPage from "@/components/page/BriefPage";
import JsonLd from "@/components/seo/JsonLd";
import { servicePageJsonLd } from "@/lib/json-ld";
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
  "Choose your first workflow|/blog/first-workflow"
];

export const metadata = pageMetadata({
  path: "/services/workflow-automation",
  title: content[1] + " | Logixyn",
  description: content[2],
});

export default function Page() {
  const service = servicePageJsonLd("/services/workflow-automation");
  return (
    <>
      {service ? <JsonLd data={service} /> : null}
      <BriefPage content={content} path="/services/workflow-automation" />
    </>
  );
}

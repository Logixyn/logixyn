import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Government & teaming",
  "AI automation and technology for U.S. public-sector teaming",
  "Logixyn LLC is based in Charlotte, NC. We welcome scoped subcontracting discussions with prime contractors and public organizations.",
  "Work packages|Start with a process map, a prototype using synthetic requests, an API connector or a portal feature. Define the inputs, acceptance tests and documentation your team needs.",
  "Reporting modernization|Define each measure and its source. Deliver a draft report and reconcile sample totals against an approved reference file. Limit access to the fields needed for the test.",
  "Prototype and integration testing|A prime can supply a sandbox and fictional records. A work package can include a field map, working connector, exception log and recovery instructions. Test missing fields, duplicate requests and outages before the designated owner accepts delivery.",
  "Partner review|Share a public opportunity reference, your role, deadline and scope. Each project depends on the contract terms, staff availability, work location and data handling requirements.",
  "Delivery and handoff|Agree on who approves changes and how to test failure cases. Decide who owns source files, test evidence and ongoing support. Mission decisions stay with authorized staff.",
  "Relevant work|The linked software and education examples illustrate technical capabilities. They are commercial and education examples, not government past performance.",
  "Private review|Begin with a public scope summary. Before sharing examples, agree on permitted recipients, confidentiality terms and a secure channel. References require prior permission.",
  "Discuss Teaming|/contact?intent=teaming",
  "Request relevant examples|/contact?intent=teaming&topic=references",
  "Request a capability statement|/contact?intent=teaming&topic=capabilities",
  "Voice platform|/portfolio/ai-receptionist",
  "Property inbox|/portfolio/email-automation",
  "Education website|/portfolio/charter-school-website",
  "Scoping checklist for primes|/blog/technical-work-package",
  "Security requirements|/security"
];

export const metadata = pageMetadata({
  path: "/government",
  title: "AI automation for U.S. public-sector teaming | Logixyn",
  description: content[2],
});

export default function Page() {
  return <BriefPage content={content} path="/government" />;
}

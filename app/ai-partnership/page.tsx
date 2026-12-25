import FaqList from "@/components/page/FaqList";
import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "AI partnership",
  "Managed AI & automation support",
  "Start with a review of your existing system, its owners and the problems that interrupt daily work.",
  "Agree on coverage|Specify support hours, channels, monitoring intervals and response targets in the agreement. Choose who can pause a workflow, notify affected staff and restore the prior version.",
  "Separate maintenance from new work|Define which fixes, training and changes are included. Quote new integrations, additional workflows and third-party usage separately.",
  "Example review|A fictional report shows 40 requests, four exceptions and two duplicate records. The next step is to test duplicate detection before extending the pilot. Agree on a reporting schedule and data handoff at exit.",
  "Discuss ongoing support|/contact?topic=support",
  "Responsible AI|/security",
  "Insights|/blog",
  "How to test an AI agent before it acts|/blog/agent-review",
  "Managed AI support|/solutions/managed-ai"
];

export const metadata = pageMetadata({
  path: "/ai-partnership",
  title: content[1] + " | Logixyn",
  description: content[2],
});

export default function Page() {
  return <><BriefPage content={content} path="/ai-partnership" /><FaqList items={[
    { q: "Is ongoing support required?", a: "No. Discuss a handoff or a separate support agreement before launch." },
    { q: "When will an issue get a response?", a: "Coverage hours, escalation contacts and response targets depend on your signed scope." },
  ]} /></>;
}

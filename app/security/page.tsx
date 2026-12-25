import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Project planning",
  "Security, privacy and responsible AI",
  "Use these questions to define safeguards before connecting a system. Specific controls and obligations depend on the project and require confirmation.",
  "What information is necessary?|Map each field to a purpose. Start with fictional records. Review vendors, processing locations, retention, deletion and data export before granting access.",
  "Who can take action?|Identify the account owner, minimum permissions and approval steps. Reserve eligibility, financial actions, professional advice and sensitive decisions for authorized people.",
  "How will the system fail safely?|Test ambiguous messages, unavailable services and conflicting instructions. Specify when to pause, contact a person, reverse a change or switch to manual processing.",
  "Who reviews the work?|Agree on test cases, permitted logs, access reviews, incident contacts, notification timelines and handoff. Review regulated or restricted work separately before sharing data.",
  "Discuss project requirements|/contact",
  "Website privacy|/privacy",
  "Managed support|/ai-partnership",
  "Who owns an integration after launch?|/blog/integration-handoff",
  "Government teaming|/government"
];

export const metadata = pageMetadata({
  path: "/security",
  title: content[1] + " | Logixyn",
  description: content[2],
});

export default function Page() {
  return <BriefPage content={content} path="/security" />;
}

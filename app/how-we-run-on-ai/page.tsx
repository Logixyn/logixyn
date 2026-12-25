import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Inside Logixyn",
  "AI in practice at Logixyn",
  "Our website illustrates two ways to handle routine inquiries while keeping decisions with people.",
  "Website assistant|Logi is the AI chat on this website. Use it for general service questions. Ask a person to confirm pricing, scope and availability.",
  "Illustrative voice exchange|Caller asks for a morning appointment. Logixyn Voice AI collects a preference. The office checks the calendar and confirms the time. This example does not place a call or reserve a slot.",
  "Before automating a handoff|Choose the information an agent may use, a person to review uncertain requests and a manual fallback. Test with fictional messages first.",
  "Explore Logixyn Voice AI|/solutions/voice-ai",
  "Project safeguards|/security",
  "Insights and practical guides|/blog",
  "How to test an AI agent before it acts|/blog/agent-review",
  "How a prime can define an automation work package|/blog/technical-work-package",
  "Discuss Your Project|/contact"
];

export const metadata = pageMetadata({
  path: "/how-we-run-on-ai",
  title: "How Logixyn Uses AI in Daily Operations",
  description: content[2],
});

export default function Page() {
  return <BriefPage content={content} path="/how-we-run-on-ai" />;
}

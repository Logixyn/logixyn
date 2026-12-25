import BriefPage from "@/components/page/BriefPage";
import JsonLd from "@/components/seo/JsonLd";
import { servicePageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Capabilities",
  "AI agents and voice automation",
  "Choose a narrow job for an agent, such as collecting callback details or drafting answers to routine requests.",
  "Define a useful answer|Bring approved service information, sample questions and a list of decisions the agent must leave to staff.",
  "Build a test set|Compare answers to the approved source. Include unfamiliar requests, background noise, conflicting dates and callers who want a person.",
  "Plan the handoff|Agree on a queue owner and backup contact. Check that the person can see the request when a calendar or inbox is offline.",
  "Discuss Your Project|/contact?topic=ai-agents",
  "Explore Logixyn Voice AI|/solutions/voice-ai",
  "Email Agent|/solutions/communications",
  "Compare answering options|/blog/receptionist-options",
  "How to test an AI agent before it acts|/blog/agent-review",
  "Technology solutions in Charlotte|/charlotte"
];

const opening =
  "Logixyn builds AI agents and voice automation for one narrow job at a time, such as collecting callback details or drafting answers to routine requests. Each agent uses approved service information, is tested against unfamiliar requests and failures, and hands off to a named staff member when a decision belongs to a person.";

const faqs = [
  {
    q: "What should an AI agent handle first?",
    a: "Start with one narrow job, such as collecting callback details or drafting answers to routine requests, and leave decisions that need judgment to staff.",
  },
  {
    q: "How do you test an AI agent before it is used?",
    a: "Compare its answers with the approved source, and include unfamiliar requests, background noise, conflicting dates and callers who want a person.",
  },
  {
    q: "What happens when a caller needs a person?",
    a: "Agree on a queue owner and a backup contact, and check that the person can see the request when a calendar or inbox is offline.",
  },
];

export const metadata = pageMetadata({
  path: "/services/ai-agents",
  title: content[1] + " | Logixyn",
  description: content[2],
});

export default function Page() {
  const service = servicePageJsonLd("/services/ai-agents");
  return (
    <>
      {service ? <JsonLd data={service} /> : null}
      <BriefPage content={content} path="/services/ai-agents" opening={opening} faqs={faqs} faqTitle="Common questions about AI agents" />
    </>
  );
}

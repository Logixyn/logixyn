import BriefPage from "@/components/page/BriefPage";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";
import { aiAgentsPageGraphJsonLd } from "@/lib/json-ld";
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
  "Technology solutions in Charlotte|/charlotte",
  "Charlotte service business intake and scheduling automation|/blog/charlotte-service-business-intake-and-scheduling-automation",
  "Intelligent voice and customer intake platform|/portfolio/ai-receptionist",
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
  title: "AI Agents and Phone Automation, Charlotte NC | Logixyn",
  description:
    "Logixyn builds AI agents for one narrow job at a time, such as collecting callback details or drafting routine replies, with a handoff to your staff.",
});

export default function Page() {
  return (
    <>
      <JsonLd data={aiAgentsPageGraphJsonLd(faqs)} />
      <BriefPage
        content={content}
        path="/services/ai-agents"
        opening={opening}
        openingClassName="answer-first"
        includeJsonLd={false}
        faqs={faqs}
        faqTitle="Common questions about AI agents"
        beforeBody={
          <CapabilityTable
            embedded
            label="AI agent jobs, agent actions, and staff ownership"
            headers={["Job", "Agent may do", "Staff keeps"]}
            rows={[
              [
                "Collect callback details",
                "Record the caller, reason, and preferred time",
                "Confirm the callback and any commitment",
              ],
              [
                "Draft a routine answer",
                "Draft from approved service information",
                "Approve anything that changes a policy, price, or exception",
              ],
              [
                "Caller asks for a person",
                "Offer the handoff",
                "The named queue owner takes the request",
              ],
              [
                "Calendar or inbox is offline",
                "Surface the failed handoff",
                "The backup contact can still see the request",
              ],
            ]}
          />
        }
      />
    </>
  );
}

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
  "Compare answering options|/blog/receptionist-options"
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
      <BriefPage content={content} path="/services/ai-agents" />
    </>
  );
}

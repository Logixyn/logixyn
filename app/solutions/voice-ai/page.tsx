import BriefPage from "@/components/page/BriefPage";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";
import { voiceAiPageGraphJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

const opening =
  "Logixyn Voice AI gives callers a way to request an appointment when staff are busy. The receptionist asks for a preferred time, records the request, and routes it to the office. Staff confirm availability before a visit is booked, and urgent calls follow fallback numbers and instructions agreed before rollout.";

const faqs = [
  {
    q: "What does Logixyn Voice AI do?",
    a: "Logixyn Voice AI gives callers a way to request an appointment when staff are busy. It asks for a preferred time and routes the request to the office. Staff confirm availability.",
  },
  {
    q: "Who confirms an appointment?",
    a: "Staff confirm availability. The receptionist records the preferred time and does not treat that request as a booked visit.",
  },
  {
    q: "What should be defined before rollout?",
    a: "Define approved answers, fallback numbers and urgent-call instructions. Test a failed transfer before enabling routing.",
  },
  {
    q: "Does setup depend on the systems already in use?",
    a: "Yes. Configuration and custom development depend on the systems you use and the permissions available.",
  },
];

export const metadata = pageMetadata({
  path: "/solutions/voice-ai",
  title: "Logixyn Voice AI | AI Receptionist and Call Routing",
  description:
    "An AI receptionist asks callers for a preferred time and routes the request to your office. Staff confirm availability before any visit is booked.",
});

export default function VoiceAiPage() {
  return (
    <>
      <JsonLd data={voiceAiPageGraphJsonLd(faqs)} />
      <BriefPage
        path="/solutions/voice-ai"
        includeJsonLd={false}
        opening={opening}
        openingClassName="answer-first"
        faqs={faqs}
        faqTitle="Common questions about Logixyn Voice AI"
        content={[
          "Solutions",
          "Logixyn Voice AI",
          "Give callers a way to request an appointment when staff are busy.",
          "Illustrative workflow with sample data|An AI receptionist asks for a preferred time and routes the request to the office. Staff confirm availability.",
          "Before rollout|Define approved answers, fallback numbers and urgent-call instructions. Test a failed transfer before enabling routing.",
          "Project scope|Configuration and custom development depend on the systems you use and the permissions available.",
          "Request a walkthrough|Tell us which step you want to see. We will confirm the demonstration scope and scheduling by email. Please use fictional examples.",
          "Discuss Your Project|/contact?topic=voice-ai",
          "Related capability|/ai-receptionist/professional-offices",
          "Intelligent voice and customer intake platform|/portfolio/ai-receptionist",
          "Field services|/ai-receptionist/hvac-plumbing",
          "Property management|/ai-receptionist/property-management",
          "Salons|/ai-receptionist/salons-barbershops",
          "All solutions|/solutions",
          "AI agents and voice automation|/services/ai-agents",
          "AI receptionist or answering service?|/blog/receptionist-options",
          "How to test an AI agent before it acts|/blog/agent-review",
          "Technology solutions in Charlotte|/charlotte",
          "Charlotte service business intake and scheduling automation|/blog/charlotte-service-business-intake-and-scheduling-automation",
        ]}
        beforeBody={
          <CapabilityTable
            embedded
            label="Voice AI receptionist and staff steps"
            headers={["Step", "What the receptionist does", "What staff do"]}
            rows={[
              [
                "Caller asks for a visit",
                "Ask for a preferred time and record the request",
                "Review the request",
              ],
              [
                "Routing",
                "Send the request to the office",
                "Confirm availability before a visit is booked",
              ],
              [
                "Urgent call",
                "Follow the fallback number and urgent-call instructions",
                "Handle the urgent case",
              ],
              [
                "Failed transfer",
                "Make the failure visible in testing",
                "Confirm the fallback before routing is enabled",
              ],
            ]}
          />
        }
      />
    </>
  );
}

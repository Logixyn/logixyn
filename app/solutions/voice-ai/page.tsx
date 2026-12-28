import Link from "next/link";
import BriefPage from "@/components/page/BriefPage";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";
import { voiceAiPageGraphJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

const opening =
  "Logixyn Voice AI is an AI receptionist for Charlotte businesses, built by Logixyn, a technology company based in Charlotte, NC. It answers when staff are busy, records the caller's preferred time and reason for calling, and sends the request to your office. Staff confirm every visit, and urgent calls follow fallback numbers agreed before rollout.";

const industries = [
  {
    href: "/ai-receptionist/hvac-plumbing",
    label: "AI receptionist for HVAC and plumbing",
    text: "When a customer needs a tune-up and the technician is on a job, it collects a callback number and preferred day. It cannot dispatch emergency help.",
  },
  {
    href: "/ai-receptionist/property-management",
    label: "AI receptionist for property management",
    text: "It takes the property reference and a brief description of a routine repair. Staff verify identity and access permission separately.",
  },
  {
    href: "/ai-receptionist/salons-barbershops",
    label: "AI receptionist for salons and barbershops",
    text: "It works from the approved service menu and asks for the preferred stylist. An existing appointment stays in place until a change is confirmed.",
  },
  {
    href: "/ai-receptionist/professional-offices",
    label: "AI receptionist for professional offices",
    text: "It collects a callback preference and a general topic. Insurance, legal and tax advice stays with qualified people.",
  },
];

const faqs = [
  {
    q: "What does Logixyn Voice AI do?",
    a: "It handles routine calls such as appointment requests and questions with approved answers. It notes what the caller asked for and passes the request to the office for review.",
  },
  {
    q: "Who confirms an appointment?",
    a: "Your staff do. A preferred time is only a request until someone at the office checks availability and accepts it.",
  },
  {
    q: "Does an AI receptionist replace front desk staff?",
    a: "No. It takes routine requests, while staff review them, confirm visits and handle anything that needs judgment, such as a disputed charge or an exception to a policy.",
  },
  {
    q: "Can callers still reach a person?",
    a: "Yes. Callers who ask for a person are offered a handoff to staff. If a transfer fails, the caller is given an approved backup number.",
  },
  {
    q: "What should be agreed before launch?",
    a: "Agree on software compatibility, scripts, escalation contacts, permissions, and recording and retention rules.",
  },
  {
    q: "Does setup depend on the systems already in use?",
    a: "Yes. We check software compatibility and account permissions first, and plan a fallback queue for requests a connected system does not accept.",
  },
];

export const metadata = pageMetadata({
  path: "/solutions/voice-ai",
  title: "AI Receptionist in Charlotte, NC | Logixyn Voice AI",
  description:
    "An AI receptionist for Charlotte businesses that takes each caller's preferred time and routes the request to your office. Staff confirm every visit.",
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
          "Logixyn Voice AI",
          "AI receptionist for Charlotte businesses",
          "Give callers a way to request an appointment when staff are busy.",
          "Illustrative call with sample data|A caller asks for maintenance next Tuesday. The receptionist notes Tuesday as a preference and explains that the office needs to verify the slot and pricing.",
          "Before rollout|Define approved answers, fallback numbers and urgent-call instructions. Test a failed transfer before enabling routing.",
          "Project scope|Configuration and custom development depend on the systems you use and the permissions available.",
          "Request a walkthrough|Tell us which step you want to see. We will confirm the demonstration scope and scheduling by email. Please use fictional examples.",
          "Discuss Your Project|/contact?topic=voice-ai",
          "Intelligent voice and customer intake platform|/portfolio/ai-receptionist",
          "All solutions|/solutions",
          "AI agents and voice automation|/services/ai-agents",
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
        afterBody={
          <>
            <section className="mt-16">
              <h2 className="text-3xl font-bold">AI receptionist by industry</h2>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {industries.map((item) => (
                  <li key={item.href} className="rounded-card border border-line bg-surface-muted p-7">
                    <Link className="font-semibold text-accent underline underline-offset-4" href={item.href}>
                      {item.label}
                    </Link>
                    <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className="mt-16">
              <h2 className="text-3xl font-bold">AI receptionist, answering service or voicemail?</h2>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted">
                The right choice depends on what your callers need. Repeated questions with approved answers and routine appointment requests suit an AI receptionist. Complex or emotionally sensitive calls belong with trained people, whether that is an answering service or your own staff. Voicemail takes a message but cannot ask a follow-up question.
              </p>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">
                A mixed setup can route routine requests while keeping a direct human option. To compare, try each option on the same kinds of calls your team recently missed, using fictional records. Our guide,{" "}
                <Link className="text-accent underline underline-offset-4" href="/blog/receptionist-options">
                  AI receptionist or answering service?
                </Link>
                , explains how.
              </p>
              <CapabilityTable
                embedded
                label="AI receptionist, answering service and voicemail compared"
                headers={["Option", "Good fit for", "Check first"]}
                rows={[
                  [
                    "AI receptionist",
                    "Appointment requests and repeated questions with approved answers",
                    "What the caller hears when the calendar or transfer line is unavailable",
                  ],
                  [
                    "Answering service",
                    "Complex or sensitive calls that need a trained person",
                    "The same calendar and transfer failures",
                  ],
                  [
                    "Voicemail",
                    "Callers who can leave a message and wait for a callback",
                    "Who checks messages and returns the calls",
                  ],
                ]}
              />
            </section>
          </>
        }
      />
    </>
  );
}

import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Charlotte, North Carolina",
  "AI automation and custom software in Charlotte",
  "Logixyn is based in Charlotte. We help service businesses assess where an AI agent, a software integration or a small custom application could improve daily work.",
  "Start with a missed inquiry|Imagine a Charlotte plumbing team finishing a job when a customer calls about routine maintenance. A virtual receptionist can record a preferred time for staff to confirm. Track the number of requests that need a second call.",
  "When a connector is enough|If staff copy each request from an inbox into scheduling software, check whether both systems support secure access and matching customer identifiers. Test a duplicate request before automating entry.",
  "When to consider custom software|If multiple locations need different approval rules and no shared view exists, sketch a single intake screen first. Ask a dispatcher to test it with fictional jobs before investing in a full portal.",
  "Discuss Your Project|/contact?topic=charlotte",
  "Explore Logixyn Voice AI for field services|/ai-receptionist/hvac-plumbing",
  "Custom software and APIs|/services/software-integration",
  "North Carolina nonprofit projects|/north-carolina"
];

export const metadata = pageMetadata({
  path: "/charlotte",
  title: content[1] + " | Logixyn",
  description:
    "Logixyn is based in Charlotte and helps service businesses assess AI agents, software integration and custom applications.",
});

export default function Page() {
  return <BriefPage content={content} path="/charlotte" />;
}

import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Technology partners",
  "Build the missing piece of your product",
  "Logixyn works with software teams, agencies and implementation consultants on defined technical projects. Remote collaboration is available worldwide, subject to project requirements.",
  "Connect two platforms|For example, your team might own a customer portal while Logixyn develops a connector to a scheduling service. Start by agreeing on data fields, permitted access and a test environment.",
  "Pilot an AI feature|Use fictional requests to test an intake assistant. Decide which replies require review, how a user reaches a person and what happens when a connected tool is unavailable.",
  "Technical subcontracting|Define a feature, milestones and acceptance tests. Agree in writing who owns the client relationship, who may access data and how each team can reuse code.",
  "Post-launch support|Set the coverage window and escalation contacts. Identify who can authorize fixes, change integrations or roll back a release. Ongoing support requires an agreement.",
  "Plan a handoff|Agree on responsibilities, source ownership, technical documentation, maintenance and the time windows when teams can work together.",
  "Private review|Begin with a public scope summary. Before sharing examples, agree on permitted recipients, confidentiality terms and a secure channel. References require prior permission.",
  "Discuss a Technology Partnership|/contact?intent=partner",
  "Request relevant examples|/contact?intent=partner&topic=references",
  "Integration handoff guide|/blog/integration-handoff",
  "How to scope an API connector|/blog/scope-api-connector",
  "Explore integration services|/services/software-integration",
  "Search visibility and local SEO|/services/marketing-seo",
  "Logixyn Digital|/solutions/digital",
  "Case studies|/portfolio",
  "Review project safeguards|/security"
];

export const metadata = pageMetadata({
  path: "/partners",
  title: content[1] + " | Logixyn",
  description:
    "Logixyn works with software teams, agencies and consultants on defined technical projects, with remote collaboration available worldwide.",
});

export default function Page() {
  return <BriefPage content={content} path="/partners" />;
}

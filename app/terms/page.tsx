import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Website information",
  "Website terms of use",
  "This website introduces Logixyn services and provides ways to request a conversation.",
  "Using the site|Use the public forms for legitimate inquiries. Do not send restricted material or attempt to access another person’s records.",
  "Examples and AI responses|Examples illustrate possible workflows. Verify AI responses with a person before relying on them. This site cannot handle emergencies or provide professional advice.",
  "Project agreements|A form submission does not create an engagement or reserve a time. Project scope, fees, service levels and ownership need a separate agreement. External services have their own terms.",
  "Ask about terms|/contact",
  "Privacy notice|/privacy"
];

export const metadata = pageMetadata({
  path: "/terms",
  title: content[1] + " | Logixyn",
  description: content[2],
  noindex: true,
});

export default function Page() {
  return <BriefPage content={content} path="/terms" />;
}

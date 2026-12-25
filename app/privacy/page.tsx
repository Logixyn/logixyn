import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Website information",
  "Privacy notice",
  "This summary covers the contact, audit and chat features on logixyn.com.",
  "Inquiries|The contact and audit forms use Formspree to deliver your contact details, message and selected options for follow-up. A request does not subscribe you to marketing.",
  "Chat and appointments|The site sends chat messages to Anthropic for AI responses. Booking links open Google Calendar. These services process information under their own terms.",
  "Keep sensitive data out|Use general examples. Do not submit credentials, restricted records, personal case files or confidential details. Ask about data handling and retention before sharing project material.",
  "Privacy questions|mailto:andrew@logixyn.com",
  "Contact Logixyn|/contact"
];

export const metadata = pageMetadata({
  path: "/privacy",
  title: content[1] + " | Logixyn",
  description: content[2],
  noindex: true,
});

export default function Page() {
  return <BriefPage content={content} path="/privacy" />;
}

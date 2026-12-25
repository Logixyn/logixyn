import BriefPage from "@/components/page/BriefPage";
import { pageMetadata } from "@/lib/seo";

const content = [
  "North Carolina",
  "AI consulting for North Carolina nonprofits and schools",
  "From our Charlotte base, Logixyn helps mission-driven teams plan improvements to volunteer intake, reporting and public websites.",
  "Prepare a small pilot|Choose a recurring task and one person who can verify the result. For a multi-county volunteer program, start with one location and compare confirmed shifts with actual attendance.",
  "Set boundaries before sharing data|Use fictional records for the first walkthrough. Decide which people can see contact details and which reports only need totals. Review requirements for student and donor records before connecting systems.",
  "Write a useful project brief|List the tools involved, your budget range, the reporting deadline and who approves changes. Ask for implementation, staff training and support costs to be separated so your team can compare options.",
  "Discuss a nonprofit or school project|/contact?intent=nonprofit",
  "Volunteer reporting checklist|/blog/nonprofit-intake",
  "Education website example|/portfolio/charter-school-website",
  "Charlotte business automation|/charlotte"
];

export const metadata = pageMetadata({
  path: "/north-carolina",
  title: "Technology for North Carolina nonprofits & schools | Logixyn",
  description: content[2],
});

export default function Page() {
  return <BriefPage content={content} path="/north-carolina" />;
}

import BriefPage from "@/components/page/BriefPage";
import JsonLd from "@/components/seo/JsonLd";
import { servicePageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Capabilities",
  "Custom software, APIs and systems integration",
  "Connect business tools or design a focused application when existing screens leave staff copying records by hand.",
  "Map the records|Choose the source of truth for each field. Review system permissions, API limits and data formats before committing to a connector.",
  "Build one complete path|A service portal might pass an approved request to a CRM and return its reference number. Specify how to detect duplicate requests and recover from timeouts.",
  "Handoff|Scope a field map, test records, error queue and operator guide. Decide who will maintain credentials and approve later changes.",
  "Discuss Your Project|/contact?topic=software-integration",
  "Review project safeguards|/security",
  "Voice platform case study|/portfolio/ai-receptionist"
];

export const metadata = pageMetadata({
  path: "/services/software-integration",
  title: content[1] + " | Logixyn",
  description: content[2],
});

export default function Page() {
  const service = servicePageJsonLd("/services/software-integration");
  return (
    <>
      {service ? <JsonLd data={service} /> : null}
      <BriefPage content={content} path="/services/software-integration" />
    </>
  );
}

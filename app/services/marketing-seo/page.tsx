import BriefPage from "@/components/page/BriefPage";
import JsonLd from "@/components/seo/JsonLd";
import { servicePageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Capabilities",
  "Search visibility and local SEO",
  "Help prospective customers recognize your business and find a service page that answers their question.",
  "Check discovery|Compare submitted URLs with indexed pages. Review redirects, canonical addresses and the actual words customers use to describe the business.",
  "Make the business identifiable|Align your site name, public profiles and service descriptions. Publish answers with specific examples and clear authorship.",
  "Measure meaningful visits|Track relevant search impressions, clicks and qualified inquiries separately. Search rankings and mentions in AI answers cannot be guaranteed.",
  "Discuss Your Project|/contact?topic=marketing-seo",
  "Website services|/services/websites"
];

export const metadata = pageMetadata({
  path: "/services/marketing-seo",
  title: content[1] + " | Logixyn",
  description: content[2],
});

export default function Page() {
  const service = servicePageJsonLd("/services/marketing-seo");
  return (
    <>
      {service ? <JsonLd data={service} /> : null}
      <BriefPage content={content} path="/services/marketing-seo" />
    </>
  );
}

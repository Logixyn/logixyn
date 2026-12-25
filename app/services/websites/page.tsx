import BriefPage from "@/components/page/BriefPage";
import JsonLd from "@/components/seo/JsonLd";
import { servicePageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

const content = [
  "Capabilities",
  "Websites, portals and digital experiences",
  "Help visitors find the right service, complete a task and reach the right person.",
  "Plan around the visitor|Map the pages a family, buyer or donor needs before they can act. Decide which content belongs in a public site and which needs authenticated access.",
  "Design for different devices|Include keyboard navigation, readable labels and phone layouts in acceptance criteria. Test the inquiry path with synthetic information.",
  "Plan for upkeep|Agree on who edits content, how forms connect to staff and how redirects, accessibility reviews and future changes will be handled.",
  "Discuss Your Project|/contact?topic=websites",
  "Brand and website case study|/portfolio/service-brand-site",
  "School site|/portfolio/charter-school-website",
  "Logixyn Digital|/solutions/digital",
  "Search visibility and local SEO|/services/marketing-seo",
  "Case studies|/portfolio",
  "Practical guides|/blog",
  "When Charlotte Businesses Outgrow Spreadsheets: Custom Operations Portals vs. Off-the-Shelf SaaS|/blog/custom-internal-portal-vs-spreadsheets",
  "Website and portal development in Charlotte|/charlotte"
];

const opening =
  "Logixyn designs websites, portals and digital experiences so visitors can find the right service, complete a task and reach the right person. Projects separate public pages from content that needs authenticated access, include keyboard and phone layouts in acceptance criteria, and agree who maintains content, forms and redirects after launch.";

const faqs = [
  {
    q: "What is the difference between a website and a portal?",
    a: "A public site helps visitors find a service and reach the right person. A portal adds authenticated access for content or tasks that should not be public.",
  },
  {
    q: "How do you check a site on different devices?",
    a: "Include keyboard navigation, readable labels and phone layouts in acceptance criteria, and test the inquiry path with synthetic information.",
  },
  {
    q: "Who maintains the site after launch?",
    a: "Agree on who edits content, how forms connect to staff, and how redirects, accessibility reviews and future changes will be handled.",
  },
];

export const metadata = pageMetadata({
  path: "/services/websites",
  title: content[1] + " | Logixyn",
  description: content[2],
});

export default function Page() {
  const service = servicePageJsonLd("/services/websites");
  return (
    <>
      {service ? <JsonLd data={service} /> : null}
      <BriefPage content={content} path="/services/websites" opening={opening} faqs={faqs} faqTitle="Common questions about websites and portals" />
    </>
  );
}

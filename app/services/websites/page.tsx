import BriefPage from "@/components/page/BriefPage";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";
import { websitesPageGraphJsonLd } from "@/lib/json-ld";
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
  "Website and portal development in Charlotte|/charlotte",
  "Replacing legacy Access and Excel ops trackers|/blog/replacing-legacy-access-and-excel-ops-trackers",
  "Nonprofit and school technology|/nonprofits",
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
  title: "Website and Portal Development in Charlotte | Logixyn",
  description:
    "Logixyn designs websites and portals that help visitors find a service, complete a task and reach the right person, with upkeep agreed before launch.",
});

export default function Page() {
  return (
    <>
      <JsonLd data={websitesPageGraphJsonLd(faqs)} />
      <BriefPage
        content={content}
        path="/services/websites"
        opening={opening}
        openingClassName="answer-first"
        includeJsonLd={false}
        faqs={faqs}
        faqTitle="Common questions about websites and portals"
        beforeBody={
          <CapabilityTable
            embedded
            label="Public website and portal needs"
            headers={["Need", "Public website", "Portal"]}
            rows={[
              [
                "Find a service and reach the right person",
                "Yes",
                "Optional",
              ],
              [
                "Content or tasks that should not be public",
                "No",
                "Authenticated access",
              ],
              [
                "Keyboard navigation, labels, and phone layouts",
                "Include in acceptance criteria",
                "Include in acceptance criteria",
              ],
              [
                "After launch",
                "Agree who edits content, how forms reach staff, and how redirects are handled",
                "Agree who manages access, content, and later changes",
              ],
            ]}
          />
        }
      />
    </>
  );
}

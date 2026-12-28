import JsonLd from "@/components/seo/JsonLd";
import { marketingSeoPageGraphJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import CtaBand from "@/components/page/CtaBand";
import AuditButton from "@/components/AuditButton";
import CapabilityTable from "@/components/page/CapabilityTable";

const faqs = [
  {
    q: "What does search visibility work include?",
    a: "We review how people find the business, whether service pages answer the question they searched, and whether public profiles match the site. Rankings and mentions in AI answers are measured separately and are not promised.",
  },
  {
    q: "Do you start with technical fixes or new content?",
    a: "Start with discovery: submitted URLs, indexed pages, redirects, canonical addresses and the words customers actually use. Content is added when a page does not yet answer a real question.",
  },
  {
    q: "How should a local organization measure progress?",
    a: "Track relevant search impressions, clicks and qualified inquiries separately. A ranking change is useful context, but a completed inquiry is the commercial result to review.",
  },
  {
    q: "Can this work sit alongside a website project?",
    a: "Yes. Search visibility is easier to maintain when service pages, titles and contact paths are planned with the site. Website design and search work can be scoped together or separately.",
  },
];

export const metadata = pageMetadata({
  path: "/services/marketing-seo",
  title: "Local SEO and Search Visibility, Charlotte | Logixyn",
  description:
    "We review how people find your business, whether public profiles match your site, and whether each service page answers the question a customer asked.",
});

export default function Page() {
  return (
    <>
      <JsonLd data={marketingSeoPageGraphJsonLd(faqs)} />
      <PageHero eyebrow="Capabilities" title="Search visibility and local SEO">
        <p className="answer-first">
          Logixyn helps Charlotte and North Carolina organizations make the right service page easy to find. Search visibility work reviews how people discover the business, whether public profiles match the site, and whether each service page answers the question a prospective customer asked. Progress is reviewed through impressions, clicks and qualified inquiries.
        </p>
        <div className="pt-4">
          <AuditButton href="/contact?topic=marketing-seo" />
        </div>
      </PageHero>

      <CapabilityTable
        label="Search visibility checks"
        headers={["Check", "What to compare", "What to record"]}
        rows={[
          [
            "Discovery",
            "Submitted URLs, indexed pages, redirects, and canonical addresses",
            "Pages a prospective customer cannot reach",
          ],
          [
            "Public identity",
            "Site name, public profiles, and service descriptions",
            "Mismatches between the site and profiles",
          ],
          [
            "Service page",
            "The words customers use and the answer on the page",
            "Questions the page does not yet answer",
          ],
          [
            "Progress",
            "Relevant impressions, clicks, and qualified inquiries",
            "Review each measure separately",
          ],
        ]}
      />

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="text-3xl font-bold">Make the right service page easy to find</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          Search visibility work helps a prospective customer recognize the business and land on a page that answers the question they asked. Logixyn reviews discovery, public identity and the service pages themselves.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Check discovery</h2>
            <p className="mt-3 leading-relaxed text-muted">Compare submitted URLs with indexed pages. Review redirects, canonical addresses and the actual words customers use to describe the business.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Make the business identifiable</h2>
            <p className="mt-3 leading-relaxed text-muted">Align your site name, public profiles and service descriptions. Publish answers with specific examples and clear authorship.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7 sm:col-span-2">
            <h2 className="text-xl font-semibold">Measure meaningful visits</h2>
            <p className="mt-3 leading-relaxed text-muted">Track relevant search impressions, clicks and qualified inquiries separately. Rankings and mentions in AI answers are measured, not promised.</p>
          </section>
        </div>
      </section>

      <RelatedLinks
        title="Related website and visibility pages"
        links={[
          { href: "/services", label: "All capabilities" },
          { href: "/services/websites", label: "Website services" },
          { href: "/solutions/digital", label: "Logixyn Digital websites and portals" },
          { href: "/charlotte", label: "Charlotte technology services" },
          { href: "/north-carolina", label: "Technology solutions in North Carolina" },
          { href: "/nonprofits", label: "Nonprofit and school technology" },
          { href: "/resources", label: "Worksheets and planning guides" },
        ]}
      />
      <FaqList items={faqs} title="Questions about search visibility" includeJsonLd={false} />
      <CtaBand
        auditHref="/contact?topic=marketing-seo"
        title="Discuss a search visibility project."
        text="Share the services you want people to find and the pages that should answer those questions."
      />
    </>
  );
}

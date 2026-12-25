import Capabilities from "@/components/Capabilities";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import CaseStudies from "@/components/sections/CaseStudies";
import WhoWeServe from "@/components/sections/home/WhoWeServe";
import Faq from "@/components/sections/Faq";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Logixyn | Technology Solutions & Custom Software",
  description: "U.S.-based technology company building custom software, system integrations and workflow automation for businesses, nonprofits and technology partners.",
});
export default function HomePage() {
  return (
    <>
      <BreadcrumbJsonLd path="/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebSite", name: "Logixyn",
        "@id": "https://logixyn.com/#website", url: "https://logixyn.com/",
        publisher: { "@id": "https://logixyn.com/#organization" },
      }) }} />
      <Hero />
      <WhoWeServe />
      <Capabilities home />
      <CaseStudies />
      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">From one task to a working system</h2>
        <p className="my-5 text-lg text-muted">Map a repetitive task, agree on a design and test a pilot with sample data. Before launch, decide which actions need approval, who handles exceptions and what ongoing support should cover.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Link className="text-accent underline" href="/security">Review our responsible AI guidance</Link>
          <Link className="text-accent underline" href="/resources">Worksheets and planning guides</Link>
        </div>
      </section>
      <Faq />
      <section id="audit" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-section"><h2 className="text-3xl font-bold">Complimentary AI Opportunity Assessment</h2><p className="my-5">Have one repetitive task in mind? Explore it in a 30-minute conversation.</p><Link className="text-accent underline" href="/ai-opportunity-audit#audit">Find an AI Opportunity</Link></section>
    </>
  );
}

import Capabilities from "@/components/Capabilities";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import CaseStudies from "@/components/sections/CaseStudies";
import WhoWeServe from "@/components/sections/home/WhoWeServe";
import Faq from "@/components/sections/Faq";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";
import { homePageGraphJsonLd } from "@/lib/json-ld";
import { homepageFaqs } from "@/lib/homepage-faqs";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Logixyn | Technology Solutions & Custom Software",
  description: "U.S.-based technology company building custom software, system integrations and workflow automation for businesses, nonprofits and technology partners.",
});
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={homePageGraphJsonLd(
          homepageFaqs.map((faq) => ({ q: faq.question, a: faq.answer })),
        )}
      />
      <Hero />
      <WhoWeServe />
      <CapabilityTable
        label="Where to start with Logixyn"
        headers={["Need", "Starting point", "Where to read more"]}
        rows={[
          [
            "Staff repeat the same steps between tools",
            "Workflow automation, with staff approval on exceptions",
            { href: "/services/workflow-automation", label: "/services/workflow-automation" },
          ],
          [
            "Two systems already store the record, and staff copy it by hand",
            "A connector or systems integration",
            { href: "/services/software-integration", label: "/services/software-integration" },
          ],
          [
            "No existing screen fits the approval path",
            "A focused custom application or internal portal",
            { href: "/services", label: "/services" },
          ],
          [
            "Calls or routine questions arrive while staff are busy",
            "Voice, chat, or an AI agent, with a person confirming the result",
            { href: "/services/ai-agents", label: "/services/ai-agents" },
          ],
          [
            "A nonprofit needs cleaner intake or board reporting",
            "Map one recurring task and keep staff review",
            { href: "/nonprofits", label: "/nonprofits" },
          ],
          [
            "Estimate unbilled work and admin time with your own numbers",
            "Unbilled Work and Admin Time Estimator",
            { href: "/tools/ops-leak-estimator", label: "/tools/ops-leak-estimator" },
          ],
        ]}
      />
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

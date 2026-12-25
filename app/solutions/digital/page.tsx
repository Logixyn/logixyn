import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import CtaBand from "@/components/page/CtaBand";
import AuditButton from "@/components/AuditButton";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/solutions/digital",
  title: "Logixyn Digital | Websites, Portals and Custom Apps",
  description: "Design a website, portal or custom application around a task visitors need to finish.",
});

const faqs = [
  {
    q: "What does Logixyn Digital cover?",
    a: "Logixyn Digital covers websites, portals and custom applications designed around a task visitors need to finish, such as reviewing a service and submitting a request.",
  },
  {
    q: "How do you decide between a website and a portal?",
    a: "A public website is enough when visitors need information and a contact path. A portal is considered when people need to sign in, check status or submit records that should not be public.",
  },
  {
    q: "What should be tested before launch?",
    a: "Test keyboard access, mobile layout and failed submissions. Agree who maintains content, who receives inquiries and how access is managed after launch.",
  },
  {
    q: "Can a digital project connect to existing tools?",
    a: "Often yes, when those tools allow the needed access. Form delivery, CRM updates and staff notifications are scoped after the destination systems are reviewed.",
  },
];

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Logixyn Digital",
  description: "Design a website, portal or custom application around a task visitors need to finish.",
  serviceType: "Websites, Portals and Custom Apps",
  url: "https://logixyn.com/solutions/digital",
  provider: { "@id": "https://logixyn.com/#organization" },
};

export default function DigitalSolutionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }}
      />
      <BreadcrumbJsonLd path="/solutions/digital" />
      <PageHero eyebrow="Solutions" title="Logixyn Digital">
        <p>Websites, Portals and Custom Apps. Design a website, portal or custom application around a task visitors need to finish.</p>
        <div className="pt-4">
          <AuditButton href="/contact" label="Discuss Your Project" />
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-section sm:px-6">
        <h2 className="text-3xl font-bold">Design the site around the task visitors need to finish</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          Logixyn Digital helps organizations publish a website, portal or custom application that lets a visitor find the right service, complete a request and reach the right person. The first version should make that path obvious on a phone, with a clear receipt after submission.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Illustrative workflow with sample data</h2>
            <p className="mt-3 leading-relaxed text-muted">A visitor chooses a service, reviews eligibility and submits a quote request. A receipt explains how the team will respond.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Before rollout</h2>
            <p className="mt-3 leading-relaxed text-muted">Test keyboard access, mobile layout and failed submissions. Agree who maintains content and manages access.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Project scope</h2>
            <p className="mt-3 leading-relaxed text-muted">Configuration and custom development depend on the systems you use and the permissions available.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Request a walkthrough</h2>
            <p className="mt-3 leading-relaxed text-muted">Tell us which step you want to see. We will confirm the demonstration scope and scheduling by email. Please use fictional examples.</p>
          </section>
        </div>
      </section>

      <RelatedLinks
        title="Related digital pages"
        links={[
          { href: "/services/websites", label: "Website services" },
          { href: "/services/marketing-seo", label: "Search visibility and local SEO" },
          { href: "/portfolio/service-brand-site", label: "Field services website example" },
          { href: "/charlotte", label: "Charlotte technology services" },
          { href: "/solutions", label: "All solutions" },
          { href: "/contact", label: "Discuss Your Project" },
        ]}
      />
      <FaqList items={faqs} title="Questions about websites, portals and custom apps" />
      <CtaBand
        title="Discuss a website, portal or custom application."
        text="Share the task visitors need to finish and the systems that should receive the request."
      />
    </>
  );
}

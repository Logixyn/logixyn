import { pageMetadata } from "@/lib/seo";
import { serviceJsonLd } from "@/lib/json-ld";
import PageHero from "@/components/page/PageHero";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import CtaBand from "@/components/page/CtaBand";
import AuditButton from "@/components/AuditButton";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  path: "/government",
  title: "Technology for U.S. public-sector teaming | Logixyn",
  description:
    "Logixyn LLC is based in Charlotte, NC. We welcome scoped subcontracting discussions with prime contractors and public organizations.",
});

const faqs = [
  {
    q: "What kind of public-sector teaming does Logixyn discuss?",
    a: "Logixyn welcomes scoped subcontracting discussions with prime contractors and public organizations. Typical work packages include a process map, a prototype using synthetic requests, an API connector or a portal feature.",
  },
  {
    q: "What should a prime share in a first conversation?",
    a: "Start with a public opportunity reference, your role, the deadline and a public scope summary. Do not send restricted, controlled or non-public project data in the first outreach.",
  },
  {
    q: "Are the linked case studies government past performance?",
    a: "No. The linked software and education examples illustrate technical capabilities. They are commercial and education examples, not government past performance.",
  },
  {
    q: "How is delivery accepted?",
    a: "Agree on inputs, acceptance tests, documentation and who can approve changes. Test missing fields, duplicate requests and outages before the designated owner accepts delivery.",
  },
];

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd path="/government" />
      <JsonLd
        data={serviceJsonLd({
          name: "U.S. public-sector teaming and technology subcontracting",
          description:
            "Scoped software, integration and automation work packages for prime contractors and public organizations.",
          serviceType: "Technology subcontracting",
          path: "/government",
          areaServed: "United States",
        })}
      />
      <PageHero
        eyebrow="Government & teaming"
        title="Technology for U.S. public-sector teaming"
      >
        <p>
          Logixyn LLC is based in Charlotte, NC. We welcome scoped subcontracting discussions with prime contractors and public organizations.
        </p>
        <div className="pt-4">
          <AuditButton href="/contact?intent=teaming" label="Discuss Teaming" />
        </div>
      </PageHero>

      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">U.S. public-sector teaming and subcontracting</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          Prime contractors and public organizations can discuss a defined technical work package with Logixyn: a prototype, connector, portal feature or reporting aid with clear inputs and acceptance tests. Each project depends on the contract terms, staff availability, work location and data handling requirements. Preliminary outreach should stay limited to public details.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Work packages</h2>
            <p className="mt-3 leading-relaxed text-muted">Start with a process map, a prototype using synthetic requests, an API connector or a portal feature. Define the inputs, acceptance tests and documentation your team needs.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Reporting modernization</h2>
            <p className="mt-3 leading-relaxed text-muted">Define each measure and its source. Deliver a draft report and reconcile sample totals against an approved reference file. Limit access to the fields needed for the test.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Prototype and integration testing</h2>
            <p className="mt-3 leading-relaxed text-muted">A prime can supply a sandbox and fictional records. A work package can include a field map, working connector, exception log and recovery instructions. Test missing fields, duplicate requests and outages before the designated owner accepts delivery.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Partner review</h2>
            <p className="mt-3 leading-relaxed text-muted">Share a public opportunity reference, your role, deadline and scope. Each project depends on the contract terms, staff availability, work location and data handling requirements.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Delivery and handoff</h2>
            <p className="mt-3 leading-relaxed text-muted">Agree on who approves changes and how to test failure cases. Decide who owns source files, test evidence and ongoing support. Mission decisions stay with authorized staff.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Relevant work</h2>
            <p className="mt-3 leading-relaxed text-muted">The linked software and education examples illustrate technical capabilities. They are commercial and education examples, not government past performance.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7 sm:col-span-2">
            <h2 className="text-xl font-semibold">Private review</h2>
            <p className="mt-3 leading-relaxed text-muted">Begin with a public scope summary. Before sharing examples, agree on permitted recipients, confidentiality terms and a secure channel. References require prior permission.</p>
          </section>
        </div>
      </section>

      <RelatedLinks
        title="Teaming resources"
        links={[
          { href: "/blog/technical-work-package", label: "How a prime can define an automation work package" },
          { href: "/security", label: "Security, privacy and responsible AI" },
          { href: "/portfolio/ai-receptionist", label: "Voice platform example" },
          { href: "/portfolio/email-automation", label: "Property inbox example" },
          { href: "/portfolio/charter-school-website", label: "Education website example" },
          { href: "/partners", label: "Technology partner projects" },
          { href: "/contact?intent=teaming&topic=references", label: "Request relevant examples" },
          { href: "/contact?intent=teaming&topic=capabilities", label: "Request a capability statement" },
        ]}
      />
      <FaqList items={faqs} title="Common questions about teaming" />
      <CtaBand
        auditHref="/contact?intent=teaming"
        title="Discuss a scoped teaming work package."
        text="Share a public opportunity reference, your role and the technical scope."
      />
    </>
  );
}

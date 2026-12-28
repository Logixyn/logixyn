import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { softwareIntegrationPageGraphJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page/PageHero";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import CtaBand from "@/components/page/CtaBand";
import AuditButton from "@/components/AuditButton";
import CapabilityTable from "@/components/page/CapabilityTable";

const faqs = [
  {
    q: "When is a custom connector a better fit than a new application?",
    a: "If staff are copying records between tools that already store the needed fields, a connector may be enough. A focused application is considered when existing screens cannot support the approval path.",
  },
  {
    q: "What do you need before building an integration?",
    a: "Identify the source of truth for each field, the permissions available, API limits and what should happen if the same update arrives twice. Start with fictional test records.",
  },
  {
    q: "How do you handle failed or duplicate updates?",
    a: "Specify how to detect a duplicate, how to recover from a timeout and who reviews the error queue. A destination should change once for a repeated event whenever the receiving system can recognize it.",
  },
  {
    q: "What does a handoff include?",
    a: "A typical handoff covers a field map, test records, an error queue and an operator guide. The receiving team should be able to diagnose a failed sync without sharing a developer account.",
  },
];

export const metadata = pageMetadata({
  path: "/services/software-integration",
  title: "Custom Software and API Integration, Charlotte | Logixyn",
  description:
    "Connect the business tools you already use, or design a focused application when existing screens leave staff copying records from system to system.",
});

export default function Page() {
  return (
    <>
      <JsonLd data={softwareIntegrationPageGraphJsonLd(faqs)} />
      <PageHero eyebrow="Capabilities" title="Custom software, APIs and systems integration">
        <p>
          Connect business tools or design a focused application when existing screens leave staff copying records by hand.
        </p>
        <p className="answer-first">
          Logixyn connects business tools, or designs a focused application, when existing screens leave staff copying records by hand. Integration starts with one change that should travel between two systems: map the records, agree on field ownership, and build one complete path that staff can test, including duplicates and timeouts.
        </p>
        <div className="pt-4">
          <AuditButton href="/contact?topic=software-integration" />
        </div>
      </PageHero>

      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">Connect the systems your team already uses</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          Software integration starts with one change that should travel between two systems. Logixyn maps the records, agrees on field ownership and builds a complete path that staff can test. Custom software is used when a connector cannot support the screens or approval rules the work requires.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          For contractors, the record is often a completed job that needs to match a posted invoice. See how that works in{" "}
          <Link href="/industries/field-service-contractors" className="text-accent underline underline-offset-4">
            dispatch and accounting systems for field service contractors
          </Link>
          .
        </p>
      </section>

      <CapabilityTable
        label="Connector or focused application"
        headers={[
          "Question",
          "Connector is the likely fit",
          "Focused application is the likely fit",
        ]}
        rows={[
          [
            "Where does the record live?",
            "Both tools already store the needed fields",
            "Existing screens cannot support the approval path",
          ],
          [
            "What is copied by hand?",
            "The same fields move between two systems",
            "Staff rebuild the process outside the current screens",
          ],
          [
            "What must be specified?",
            "Source of truth, permissions, API limits, and duplicate handling",
            "The approval path, plus the same field and error rules",
          ],
          [
            "What does handoff include?",
            "Field map, test records, error queue, and operator guide",
            "The same handoff, plus the screens staff will use",
          ],
        ]}
      />

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Map the records</h2>
            <p className="mt-3 leading-relaxed text-muted">Choose the source of truth for each field. Review system permissions, API limits and data formats before committing to a connector.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Build one complete path</h2>
            <p className="mt-3 leading-relaxed text-muted">A service portal might pass an approved request to a CRM and return its reference number. Specify how to detect duplicate requests and recover from timeouts.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7 sm:col-span-2">
            <h2 className="text-xl font-semibold">Handoff</h2>
            <p className="mt-3 leading-relaxed text-muted">Scope a field map, test records, error queue and operator guide. Decide who will maintain credentials and approve later changes.</p>
          </section>
        </div>
      </section>

      <RelatedLinks
        title="Related integration pages"
        links={[
          { href: "/services", label: "All capabilities" },
          { href: "/solutions/connect", label: "Logixyn Connect" },
          { href: "/blog/scope-api-connector", label: "How to scope an API connector" },
          { href: "/blog/connecting-crm-scheduling-accounting-without-reentry", label: "How to Connect CRM, Scheduling, and Accounting Without Ripping Out Your Existing Software" },
          { href: "/blog/quickbooks-field-service-integration-charlotte", label: "field service dispatch and QuickBooks handoff" },
          { href: "/blog/replacing-legacy-access-and-excel-ops-trackers", label: "moving a legacy operations tracker into an internal portal" },
          { href: "/blog/integration-handoff", label: "Who owns an integration after launch?" },
          { href: "/security", label: "Review project safeguards" },
          { href: "/portfolio/ai-receptionist", label: "Voice platform case study" },
        ]}
      />
      <FaqList items={faqs} title="Questions about software integration" includeJsonLd={false} />
      <CtaBand
        auditHref="/contact?topic=software-integration"
        title="Discuss a software integration project."
        text="Share the two systems involved and the record that should move between them."
      />
    </>
  );
}

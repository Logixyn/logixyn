import { pageMetadata } from "@/lib/seo";
import { charlottePageGraphJsonLd } from "@/lib/json-ld";
import PageHero from "@/components/page/PageHero";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import CtaBand from "@/components/page/CtaBand";
import AuditButton from "@/components/AuditButton";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  path: "/charlotte",
  title: "Custom Software & Automation in Charlotte | Logixyn",
  description:
    "Logixyn is based in Charlotte and helps organizations plan custom software, system integration and workflow automation.",
});

const faqs = [
  {
    q: "Where is Logixyn based, and which areas do you serve?",
    a: "Logixyn LLC is based in Charlotte, North Carolina. We work with organizations in Charlotte and Mecklenburg County, and remote delivery is available when project requirements allow.",
  },
  {
    q: "What does a typical Charlotte engagement look like?",
    a: "We start with one operational task, map the current steps, agree on deliverables and test with sample data. Staff review exceptions before a workflow is expanded.",
  },
  {
    q: "What will we receive from a Charlotte project?",
    a: "Depending on scope, a project can include a process map, a working integration or application, test notes, and a handoff so your team can operate the result.",
  },
  {
    q: "How do we start a conversation about a Charlotte project?",
    a: "Use the contact page to discuss your project. Share the goal, the tools involved and any timing constraints. Please use fictional examples if you describe records.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={charlottePageGraphJsonLd(faqs)} />
      <PageHero eyebrow="Charlotte, North Carolina" title="Custom software and workflow automation in Charlotte">
        <p>
          Logixyn is based in Charlotte. We help service businesses, nonprofits and partners assess where a software integration, a workflow change or a small custom application could improve daily work.
        </p>
        <p className="answer-first">
          Logixyn LLC is based in Charlotte and works with organizations in Charlotte and Mecklenburg County on custom software, systems integration, and workflow automation. A first project is usually one missed inquiry, one copied record, or one report that takes too long to assemble, tested with fictional records and reviewed by staff.
        </p>
        <div className="pt-4">
          <AuditButton href="/contact?topic=charlotte" />
        </div>
      </PageHero>

      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">Charlotte and Mecklenburg County service areas</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          From our Charlotte base, Logixyn works with organizations in Charlotte and Mecklenburg County on custom software, systems integration and workflow automation. Remote delivery is available worldwide, subject to project requirements. A good first project is often small: one missed inquiry, one copied record or one report that takes too long to assemble.
        </p>
      </section>

      <CapabilityTable
        label="Charlotte project starting points"
        headers={["Situation", "What to check first", "Likely starting point"]}
        rows={[
          [
            "A customer calls while the crew is finishing a job",
            "Whether a preferred time can be recorded for staff to confirm",
            "Missed-inquiry intake, with staff confirmation",
          ],
          [
            "Staff copy each request from an inbox into scheduling software",
            "Secure access and matching customer identifiers, plus a duplicate-request test",
            "A connector, if both systems support it",
          ],
          [
            "Several locations need different approval rules and no shared view",
            "Whether one intake screen can be tested with fictional jobs",
            "A small custom screen before a full portal",
          ],
        ]}
      />

      <section className="border-y border-band-line bg-band-bg py-section">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold">How a project works</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              We begin with the current path of one request: who receives it, which tools are opened, and who confirms the work is done. Then we agree on a small test using fictional records, review exceptions with staff, and decide whether to expand.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold">What you receive</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              A scoped project can include a process map, field notes, a working connector or application, test results and a handoff. Support after launch is optional and agreed separately. Rankings, savings and response times are not promised in advance.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">When a connector or custom screen is enough</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h3 className="text-xl font-semibold">Start with a missed inquiry</h3>
            <p className="mt-3 leading-relaxed text-muted">Imagine a Charlotte plumbing team finishing a job when a customer calls about routine maintenance. A virtual receptionist can record a preferred time for staff to confirm. Track the number of requests that need a second call.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h3 className="text-xl font-semibold">When a connector is enough</h3>
            <p className="mt-3 leading-relaxed text-muted">If staff copy each request from an inbox into scheduling software, check whether both systems support secure access and matching customer identifiers. Test a duplicate request before automating entry.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h3 className="text-xl font-semibold">When to consider custom software</h3>
            <p className="mt-3 leading-relaxed text-muted">If multiple locations need different approval rules and no shared view exists, sketch a single intake screen first. Ask a dispatcher to test it with fictional jobs before investing in a full portal.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h3 className="text-xl font-semibold">Discuss the first project</h3>
            <p className="mt-3 leading-relaxed text-muted">Share the task, the tools involved and any location or timing constraints. We will confirm whether a Charlotte or remote engagement is a fit.</p>
          </section>
        </div>
      </section>

      <RelatedLinks
        title="Related Charlotte and North Carolina pages"
        links={[
          { href: "/services", label: "Software, automation and integration capabilities" },
          { href: "/services/software-integration", label: "Custom software, APIs and systems integration" },
          { href: "/industries/field-service-contractors", label: "Field service operations and billing" },
          { href: "/industries/property-and-restoration", label: "Property and restoration work orders" },
          { href: "/industries/freight-and-logistics", label: "Freight dispatch-to-POD billing verification" },
          { href: "/ai-receptionist/hvac-plumbing", label: "Logixyn Voice AI for field services" },
          { href: "/solutions/voice-ai", label: "AI receptionist for Charlotte businesses" },
          { href: "/north-carolina", label: "North Carolina nonprofit and school projects" },
          { href: "/nonprofits", label: "Technology support for nonprofits and schools" },
          { href: "/nonprofits/it-support-charlotte", label: "IT support for Charlotte nonprofits" },
          { href: "/nonprofits/grant-and-impact-reporting", label: "Grant and impact reporting" },
          { href: "/blog/custom-internal-portal-vs-spreadsheets", label: "When Charlotte Businesses Outgrow Spreadsheets: Custom Operations Portals vs. Off-the-Shelf SaaS" },
          { href: "/blog/workflow-automation-vs-hiring-ops-admin", label: "automation or another ops admin: a cost comparison for Charlotte teams" },
          { href: "/blog/replacing-legacy-access-and-excel-ops-trackers", label: "replacing legacy Access and Excel ops trackers" },
        ]}
      />
      <FaqList items={faqs} title="Common questions from Charlotte organizations" includeJsonLd={false} />
      <CtaBand
        auditHref="/contact?topic=charlotte"
        title="Discuss a Charlotte technology project."
        text="Tell us the task, the tools involved and any timing constraints."
      />
    </>
  );
}

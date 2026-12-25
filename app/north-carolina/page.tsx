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
  path: "/north-carolina",
  title: "Technology for North Carolina nonprofits & schools | Logixyn",
  description:
    "From our Charlotte base, Logixyn helps mission-driven teams plan improvements to volunteer intake, reporting and public websites.",
});

const faqs = [
  {
    q: "Who is this North Carolina technology work for?",
    a: "Logixyn works with North Carolina nonprofits, schools and growing organizations that need clearer intake, reporting, websites or connected tools. Projects start from one recurring task.",
  },
  {
    q: "Do you replace our existing donor, student or volunteer systems?",
    a: "Not by default. We review the tools you already use and connect or extend them when access and permissions allow. A new system is considered only when the current tools cannot support the task.",
  },
  {
    q: "How should a North Carolina team prepare for a first conversation?",
    a: "Bring one recurring task, the tools involved, a budget range and the person who can verify the result. Use fictional records in the first walkthrough.",
  },
  {
    q: "Can you work outside Charlotte?",
    a: "Yes. Logixyn is based in Charlotte and can support organizations elsewhere in North Carolina, with remote delivery available when project requirements allow.",
  },
];

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd path="/north-carolina" />
      <JsonLd
        data={serviceJsonLd({
          name: "Technology services for North Carolina nonprofits, schools and growing organizations",
          description:
            "Volunteer intake, reporting, websites and workflow support for North Carolina nonprofits, schools and growing organizations.",
          serviceType: "Technology services",
          path: "/north-carolina",
          areaServed: "North Carolina",
        })}
      />
      <PageHero
        eyebrow="North Carolina"
        title="Technology consulting for North Carolina nonprofits and schools"
      >
        <p>
          From our Charlotte base, Logixyn helps mission-driven teams plan improvements to volunteer intake, reporting and public websites.
        </p>
        <div className="pt-4">
          <AuditButton href="/contact?intent=nonprofit" label="Discuss a nonprofit or school project" />
        </div>
      </PageHero>

      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">
          Technology support for North Carolina nonprofits, schools and growing organizations
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          North Carolina teams often need volunteer records, program counts and public information to stay consistent across email, forms and spreadsheets. Logixyn helps plan a small improvement, connect the tools involved and keep staff review in the process. Each project is scoped around the organization, its tools and its reporting needs.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Prepare a small pilot</h2>
            <p className="mt-3 leading-relaxed text-muted">Choose a recurring task and one person who can verify the result. For a multi-county volunteer program, start with one location and compare confirmed shifts with actual attendance.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Set boundaries before sharing data</h2>
            <p className="mt-3 leading-relaxed text-muted">Use fictional records for the first walkthrough. Decide which people can see contact details and which reports only need totals. Review requirements for student and donor records before connecting systems.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Write a useful project brief</h2>
            <p className="mt-3 leading-relaxed text-muted">List the tools involved, your budget range, the reporting deadline and who approves changes. Ask for implementation, staff training and support costs to be separated so your team can compare options.</p>
          </section>
          <section className="rounded-card border border-line bg-surface-muted p-7">
            <h2 className="text-xl font-semibold">Keep reporting tied to verified activity</h2>
            <p className="mt-3 leading-relaxed text-muted">Count attended shifts, completed requests or published pages against the source record. A submission is not the same as completed work, so staff should reconcile changes before totals go to a board or funder.</p>
          </section>
        </div>
      </section>

      <RelatedLinks
        title="Related North Carolina resources"
        links={[
          { href: "/nonprofits", label: "Technology and workflow support for nonprofits" },
          { href: "/blog/nonprofit-intake", label: "Nonprofit intake and reporting checklist" },
          { href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte", label: "Charlotte nonprofit volunteer intake and reporting" },
          { href: "/portfolio/charter-school-website", label: "Education website example" },
          { href: "/charlotte", label: "Charlotte business automation" },
        ]}
      />
      <FaqList items={faqs} title="Common questions from North Carolina teams" />
      <CtaBand
        auditHref="/contact?intent=nonprofit"
        title="Discuss a North Carolina technology project."
        text="Share one recurring task, the tools involved and the reporting need."
      />
    </>
  );
}

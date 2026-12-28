import Link from "next/link";
import type { Metadata } from "next";
import { HeartHandshake, CalendarClock, AlarmClock, FileBarChart, PhoneCall } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { nonprofitsPageGraphJsonLd } from "@/lib/json-ld";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import PageHero from "@/components/page/PageHero";
import CtaBand from "@/components/page/CtaBand";
import FaqList from "@/components/page/FaqList";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/nonprofits",
  title: "Nonprofit Technology and Automation, Charlotte | Logixyn",
  description:
    "Technology and workflow automation for nonprofits & schools. Donor thank-yous, volunteer scheduling, grant deadlines, and reporting.",
});

const useCases = [
  {
    icon: HeartHandshake,
    title: "Donor thank-yous and follow-up",
    text: "Prepare acknowledgments for staff review using donor communication preferences.",
  },
  {
    icon: CalendarClock,
    title: "Volunteer scheduling and reminders",
    text: "Volunteers sign up, get reminders, and swap shifts without your staff chasing texts.",
  },
  {
    icon: AlarmClock,
    title: "Grant deadline tracking",
    text: "Flag deadlines for the staff member responsible for verifying and submitting each report.",
  },
  {
    icon: FileBarChart,
    title: "Program reporting",
    text: "The numbers for boards and funders, pulled together from the tools you already use.",
  },
  {
    icon: PhoneCall,
    title: "Inbox and phone coverage",
    text: "Common questions get answered day or night, and anything sensitive goes to a person.",
  },
];

const faqs = [
  {
    q: "Does Logixyn provide everyday IT support for Charlotte nonprofits?",
    a: "Yes. We help nonprofits in the Charlotte area with accounts and email, computers and printers, Wi-Fi and networks, and security basics, on-site and remotely during weekday business hours. It is scoped separately from automation and reporting projects.",
    link: { href: "/nonprofits/it-support-charlotte", label: "IT support for Charlotte nonprofits" },
  },
  {
    q: "Can you work with the donor database, email and spreadsheets we already use?",
    a: "Often yes, when those tools allow the access a project needs. We review permissions and field ownership before connecting systems, and we start with fictional or sample records.",
  },
  {
    q: "Which nonprofit workflows are reasonable to automate first?",
    a: "Common starting points are donor thank-you drafts prepared for staff review, volunteer scheduling reminders, grant deadline flags for the responsible staff member, and program reporting pulled from tools the organization already uses.",
  },
  {
    q: "How should a Charlotte nonprofit start a technology project?",
    a: "Pick one recurring task, name the staff member who will review the result, and share the tools involved. We then discuss a small pilot, training and a budget that fits the organization.",
  },
  {
    q: "Do you work with schools as well as nonprofits in North Carolina?",
    a: "Yes. School and nonprofit projects can include public websites, intake workflows and reporting. Student or minor records need a privacy review before any system is connected.",
  },
];

export default function NonprofitsPage() {
  return (
    <>
      <JsonLd data={nonprofitsPageGraphJsonLd(faqs)} />
      <PageHero eyebrow="Nonprofits and education" title="Technology and workflow automation for nonprofits and schools.">
        <p>
          Small nonprofit teams do big work. We help nonprofits and
          schools streamline routine admin, so staff and volunteers can focus
          on the people you serve.
        </p>
        <p className="answer-first">
          Logixyn helps Charlotte and North Carolina nonprofits and schools keep volunteer intake, donor follow-up, and board reporting consistent across the tools they already use. Staff review stays in the process, and projects start with one recurring task. Everyday IT support for Charlotte nonprofits is a separate service.
        </p>
        <div className="pt-4">
          <AuditButton href="/contact?intent=nonprofit" label="Discuss Your Organization&apos;s Needs" />
        </div>
      </PageHero>

      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl">
              Nonprofit technology, system integration and workflow support in Charlotte and North Carolina
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
              Charlotte and North Carolina nonprofits often need volunteer intake, donor follow-up and board reporting to move cleanly between the tools they already use. Logixyn helps with that technology work: mapping the current process, connecting systems where access allows, and automating a repeatable step with staff review. Everyday help with accounts, computers and Wi-Fi is covered separately under{" "}
              <Link href="/nonprofits/it-support-charlotte" className="text-accent underline">IT support for Charlotte nonprofits</Link>
              . Teams in Charlotte can also review our{" "}
              <Link href="/charlotte" className="text-accent underline">Charlotte technology services</Link>
              {" "}and the broader{" "}
              <Link href="/services" className="text-accent underline">capabilities list</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <CapabilityTable
        label="Nonprofit tasks and staff checks"
        headers={["Nonprofit task", "What the workflow does", "Human check"]}
        rows={[
          [
            "Donor thank-yous and follow-up",
            "Prepare acknowledgments using donor communication preferences",
            "Staff review before sending",
          ],
          [
            "Volunteer scheduling and reminders",
            "Record sign-ups, reminders, and shift swaps",
            "Staff handle exceptions",
          ],
          [
            "Grant deadline tracking",
            "Flag deadlines for the responsible staff member",
            "That person verifies and submits the report",
          ],
          [
            "Program reporting",
            "Pull board and funder numbers from tools already in use",
            "Staff reconcile totals before they go out",
          ],
          [
            "Inbox and phone coverage",
            "Answer common questions and route sensitive items",
            "A person handles sensitive requests",
          ],
        ]}
      />

      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Where technology helps nonprofits most</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((u, i) => (
              <Reveal key={u.title} delay={i * 0.05} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-line bg-surface-muted p-7">
                  <u.icon size={24} className="text-accent" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-5 font-heading text-lg font-semibold">{u.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{u.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-band-line bg-band-bg py-section">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold">Built on the tools you already have</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Wherever we can, we work with the tools your nonprofit already owns,
              like your email, donor database, and spreadsheets. No new system for
              your team to learn unless it truly helps.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-heading text-2xl font-bold">Scoped to nonprofit budgets</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              We start small, with the one task that frees up the most time, and
              size the work to what your budget can carry.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold">Start with a small pilot</h2>
        <p className="my-4 text-muted">Example with fictional data: volunteer request &rarr; staff review &rarr; approved reminder &rarr; verified program count. Scope a pilot, staff training and a budget review before expanding. Agree on privacy requirements before handling student or minor records. A practical starting point is the{" "}
          <Link href="/blog/nonprofit-intake" className="text-accent underline">nonprofit intake and reporting checklist</Link>
          {". "}
          <Link href="/blog/nonprofit-grant-reporting-unique-participants" className="text-accent underline">Unique Participants vs. Total Attendance: Clean Nonprofit Grant &amp; Board Reporting Without Double-Counting</Link>
          {" "}covers unique-participant counts for grant and board reports.
        </p>
        <div className="flex flex-wrap gap-6 text-accent">
          <Link href="/portfolio/charter-school-website">School website example</Link>
          <Link href="/charlotte">Charlotte technology services</Link>
          <Link href="/services">All capabilities</Link>
          <Link href="/contact?intent=nonprofit">Request a nonprofit consultation</Link>
          <Link href="/contact?intent=nonprofit&topic=rfp">Discuss an RFP</Link>
          <Link href="/nonprofits/grant-and-impact-reporting">Grant and impact reporting</Link>
          <Link href="/nonprofits/multi-program-grant-compliance-tracking-charlotte">multi-program grant compliance and funder reporting</Link>
          <Link href="/nonprofits/volunteer-intake-and-donor-reporting-charlotte">Volunteer intake and donor reporting</Link>
        </div>
      </section>
      <FaqList items={faqs} title="Common questions from nonprofits" includeJsonLd={false} />
      <CtaBand
        auditHref="/contact?intent=nonprofit"
        title="Discuss your organization&apos;s technology project."
        text="Share one recurring task, the tools involved and any timing constraints."
      />
    </>
  );
}

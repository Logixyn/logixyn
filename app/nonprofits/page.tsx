import Link from "next/link";
import type { Metadata } from "next";
import { HeartHandshake, CalendarClock, AlarmClock, FileBarChart, PhoneCall } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import PageHero from "@/components/page/PageHero";
import CtaBand from "@/components/page/CtaBand";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/nonprofits",
  title: "AI Automation for Nonprofits & Schools | Logixyn",
  description:
    "Technology and AI automation for nonprofits & schools. Donor thank-yous, volunteer scheduling, grant deadlines, and reporting.",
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

export default function NonprofitsPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/nonprofits" />
      <PageHero eyebrow="Nonprofits and education" title="Technology and AI automation for nonprofits and schools.">
        <p>
          Small nonprofit teams do big work. We help nonprofits and
          schools hand the routine admin to AI, so staff and volunteers can focus
          on the people you serve.
        </p>
        <div className="pt-4">
          <AuditButton href="/contact?intent=nonprofit" label="Discuss Your Organization&apos;s Needs" />
        </div>
      </PageHero>

      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Where AI helps nonprofits most</h2>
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

      <section className="mx-auto max-w-4xl px-5 pb-16">
        <h2 className="text-3xl font-bold">Start with a small pilot</h2>
        <p className="my-4 text-muted">Example with fictional data: volunteer request &rarr; staff review &rarr; approved reminder &rarr; verified program count. Scope a pilot, staff training and a budget review before expanding. Agree on privacy requirements before handling student or minor records.</p>
        <div className="flex flex-wrap gap-6 text-accent"><Link href="/portfolio/charter-school-website">School website example</Link><Link href="/contact?intent=nonprofit">Request a nonprofit consultation</Link><Link href="/contact?intent=nonprofit&topic=rfp">Discuss an RFP</Link><Link href="/blog/nonprofit-intake">Intake checklist</Link></div>
      </section>
      <CtaBand auditHref="/contact?intent=nonprofit" title="Discuss your organization&apos;s needs." />
    </>
  );
}

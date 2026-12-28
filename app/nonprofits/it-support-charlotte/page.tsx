import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { nonprofitItSupportPageGraphJsonLd } from "@/lib/json-ld";
import PageHero from "@/components/page/PageHero";
import FaqList from "@/components/page/FaqList";
import RelatedLinks from "@/components/page/RelatedLinks";
import CtaBand from "@/components/page/CtaBand";
import AuditButton from "@/components/AuditButton";
import CapabilityTable from "@/components/page/CapabilityTable";
import JsonLd from "@/components/seo/JsonLd";

const contactHref = "/contact?intent=nonprofit&topic=it-support";

export const metadata = pageMetadata({
  path: "/nonprofits/it-support-charlotte",
  title: "Nonprofit IT Support in Charlotte, NC | Logixyn",
  description:
    "Everyday IT support for Charlotte nonprofits, on-site and remote on weekdays: accounts and email, computers and printers, Wi-Fi, and security basics.",
});

const areas = [
  {
    title: "Accounts and email",
    text: "We reset passwords, add and remove accounts as staff and volunteers come and go, and help with everyday Google Workspace or Microsoft 365 questions.",
  },
  {
    title: "Computers and printers",
    text: "We troubleshoot computers and printers that stop working as expected, and set up new devices so they are ready for the person who will use them.",
  },
  {
    title: "Wi-Fi and network",
    text: "We look into internet, Wi-Fi and basic office network problems, such as a room with no signal or a printer the office cannot reach.",
  },
  {
    title: "Security basics",
    text: "We turn on two-step sign-in, keep updates current and check that backups are running.",
  },
];

const faqs = [
  {
    q: "Is the support on-site or remote?",
    a: "Both. We work on-site with nonprofits in the Charlotte area and remotely, depending on what the problem needs.",
  },
  {
    q: "When is IT support available?",
    a: "On weekdays during business hours. Evenings, weekends and emergencies outside those hours are not covered unless we agree on them in writing.",
  },
  {
    q: "What does nonprofit IT support cover?",
    a: "It covers accounts and email, computers and printers, Wi-Fi and basic office networks, and security basics such as two-step sign-in, updates and backup checks.",
  },
  {
    q: "Who does the work?",
    a: "Logixyn does, led by founder Andrew Seale, with contractors when needed.",
  },
  {
    q: "Can IT support be combined with automation or reporting work?",
    a: "Yes. A nonprofit can ask for IT support alone, or alongside a separate project such as volunteer intake, donor follow-up or board reporting. Each is scoped on its own.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={nonprofitItSupportPageGraphJsonLd(faqs)} />
      <PageHero eyebrow="Nonprofits" title="IT support for Charlotte nonprofits">
        <p className="answer-first">
          Logixyn provides everyday IT support for nonprofits in the Charlotte area, on-site and remote, during weekday business hours. We help with accounts and email, computers and printers, Wi-Fi and office networks, and security basics, so staff and volunteers have someone to ask when technology gets in the way of their work.
        </p>
        <div className="pt-4">
          <AuditButton href={contactHref} label="Discuss IT Support" />
        </div>
      </PageHero>

      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">What we help with</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {areas.map((area) => (
            <section key={area.title} className="rounded-card border border-line bg-surface-muted p-7">
              <h3 className="text-xl font-semibold">{area.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{area.text}</p>
            </section>
          ))}
        </div>
        <CapabilityTable
          embedded
          label="IT support needs, what Logixyn does and what your staff decide"
          headers={["Need", "What we do", "What your staff decide"]}
          rows={[
            ["Someone joins or leaves", "Add or remove the account", "Who gets access, and to what"],
            ["A computer or printer fails", "Troubleshoot it on-site or remotely", "Whether to repair or replace it"],
            ["The Wi-Fi is unreliable", "Check the internet connection and office network", "Any change of provider or equipment"],
            ["Sign-ins need protecting", "Set up two-step sign-in", "When staff and volunteers switch over"],
          ]}
        />
      </section>

      <section className="border-y border-band-line bg-band-bg py-section">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">How it starts</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-relaxed text-muted marker:text-accent">
              <li>We list your devices, your accounts and the problems that come up most.</li>
              <li>We agree on scope, contacts, access and hours in writing.</li>
              <li>Support begins with the problems at the top of the list.</li>
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Who does the work</h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Logixyn is based in Charlotte. Founder Andrew Seale leads the support work and brings in contractors when needed. Access for anyone working on your systems is part of the written agreement.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-section">
        <h2 className="text-3xl font-bold">What is not included</h2>
        <div className="mt-6">
          <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed text-muted marker:text-accent">
            <li>Round-the-clock coverage</li>
            <li>Guaranteed response times</li>
            <li>24-hour security monitoring</li>
            <li>Compliance certification</li>
          </ul>
        </div>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          Emergencies outside weekday business hours are not covered unless we have agreed on that in writing.
        </p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          If the problem is a process rather than a device, such as sign-ups copied by hand or reports that take too long, see{" "}
          <Link href="/nonprofits" className="text-accent underline underline-offset-4">
            technology and automation for nonprofits
          </Link>
          .
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/nonprofits", label: "Nonprofit technology and automation" },
          { href: "/charlotte", label: "Technology services in Charlotte" },
          { href: "/north-carolina", label: "Technology for North Carolina nonprofits and schools" },
          { href: contactHref, label: "Contact Logixyn" },
        ]}
      />
      <FaqList items={faqs} title="Questions about nonprofit IT support" includeJsonLd={false} />
      <CtaBand
        auditHref={contactHref}
        title="Discuss IT support for your nonprofit."
        text="Tell us roughly how many devices you have and which problems come up most. Please leave out passwords and account details."
      />
    </>
  );
}

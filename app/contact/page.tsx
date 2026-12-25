import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { ArrowRight, Phone, Calendar, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import BookingButton from "@/components/BookingButton";
import { siteConfig } from "@/lib/site-config";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Logixyn | Projects & Technology Partnerships",
  description:
    "Schedule a discovery consultation or contact Logixyn about a project, partnership or teaming opportunity.",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/contact" />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line py-section">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="animate-orb absolute -top-32 right-[8%] h-[400px] w-[400px] rounded-full bg-accent/15 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Contact
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Let&apos;s discuss your project or partnership.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Based in Charlotte, North Carolina, USA. We can work remotely worldwide, subject to project requirements. Tell us about your goals, time zone and any delivery constraints. For U.S. government teaming, use only public project details. You can also review <Link href="/charlotte" className="text-accent underline">Charlotte services</Link>, <Link href="/services" className="text-accent underline">capabilities</Link> and <Link href="/blog" className="text-accent underline">practical guides</Link> before you write.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main */}
      <section className="py-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
            {/* Left: info */}
            <Reveal>
              <div className="space-y-8">
                <div className="rounded-card border border-line bg-surface-muted p-6">
                  <div className="flex items-center gap-3">
                    <Calendar size={20} className="text-accent" strokeWidth={1.75} />
                    <h2 className="font-heading font-semibold">Complimentary Discovery Consultation</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Spend 30 minutes discussing your goal, constraints and project fit. There is no obligation. Choose a time in Google Calendar and check for confirmation. Sending an inquiry does not book a meeting.</p>
                  <BookingButton className="mt-5 inline-flex items-center gap-2 rounded-pill border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent">
                    Schedule a Consultation
                    <ArrowRight size={15} aria-hidden />
                  </BookingButton>
                </div>


                <div className="rounded-card border border-line bg-surface-muted p-6">
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="text-accent" strokeWidth={1.75} />
                    <h2 className="font-heading font-semibold">Call or text</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Reach us directly during business hours.
                  </p>
                  <a
                    href={siteConfig.contactPhoneHref}
                    className="mt-3 block text-sm font-medium text-accent hover:underline"
                  >
                    {siteConfig.contactPhone}
                  </a>
                </div>

                <div className="rounded-card border border-line bg-surface-muted p-6">
                  <div className="flex items-center gap-3">
                    <Clock size={20} className="text-accent" strokeWidth={1.75} />
                    <h2 className="font-heading font-semibold">What to expect</h2>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm text-muted">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      Follow-up by email
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      Free initial consultation, no obligation
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      Honest scope and pricing upfront
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      You talk to the builder, not a sales rep
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Right: form */}
            <Reveal delay={0.1}>
              <Suspense fallback={null}>
                <p className="mb-6">Prefer email? <a className="text-accent underline" href={"mailto:" + siteConfig.contactEmail}>{siteConfig.contactEmail}</a></p>
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

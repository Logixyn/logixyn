import { siteConfig } from "@/lib/site-config";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import PageHero from "@/components/page/PageHero";
import CheckList from "@/components/page/CheckList";
import FaqList from "@/components/page/FaqList";
import ContactCta from "@/components/sections/ContactCta";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  path: "/ai-opportunity-audit",
  title: "Free AI Opportunity Audit for Businesses | Logixyn",
  description:
    "A free 30-minute AI audit for small businesses and nonprofits. Explore one repetitive task. No obligation.",
});

const faqs = [
  {
    q: "Does the form book my appointment?",
    a: "No. It sends your request. We’ll email you to arrange a time.",
  },
  {
    q: "Is the audit really free?",
    a: "Yes. The 30-minute audit is free and there's no obligation.",
  },
  {
    q: "Do I need to prepare anything?",
    a: "Bring one repetitive task and tell us how you handle it today.",
  },
  {
    q: "What's the difference between the free audit and the assessment?",
    a: "The free audit helps you decide what to automate first. The optional paid assessment covers feasibility, risks, effort estimates and an agreed roadmap. Implementation requires a separate proposal.",
  },
  {
    q: "Do I have to buy the assessment to work with you?",
    a: "No. If the right first step is obvious from the free audit, we can go straight to a project.",
  },
  {
    q: "Will you try to sell me something on the call?",
    a: "We'll tell you honestly what we'd do. If AI isn't the right fit for you yet, we'll say so.",
  },
];

export default function AuditPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/ai-opportunity-audit" />
      <PageHero eyebrow="Free AI Opportunity Audit" title="Find your first practical AI opportunity.">
        <p>
          {siteConfig.auditIntro}
        </p>
        <div className="pt-4">
          <AuditButton label={siteConfig.auditCtaLabel} href="#audit" />
        </div>
      </PageHero>

      <section className="py-section">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-card border border-accent/50 bg-surface-muted p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">Free</p>
              <h2 className="mt-2 font-heading text-2xl font-bold">The 30-minute audit</h2>
              <div className="mt-6">
                <CheckList
                  items={[
                    "A walkthrough of one repetitive task",
                    "A discussion of where automation could help",
                    "An honest read on what's worth doing now and what can wait",
                    "No obligation, and no pressure to buy anything",
                  ]}
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <div className="flex h-full flex-col rounded-card border border-line bg-surface-muted p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">Paid assessment</p>
              <h2 className="mt-2 font-heading text-2xl font-bold">AI Strategy &amp; Implementation Assessment</h2>
              <div className="mt-6">
                <CheckList
                  items={[
                    "An inventory of the tools you already use",
                    "An opportunity map, scored by impact and effort",
                    "A roadmap and effort estimates for the agreed scope",
                    "A separate proposal for implementation",
                    "A walkthrough where agreed",
                    "Delivered as a shareable web doc your team can use",
                  ]}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <p className="mx-auto max-w-4xl px-5 pb-10 text-muted">Example paid assessment for a fictional team: map the inbox workflow, compare review time and error risk, identify access needs and estimate implementation effort and cost. Prioritize a draft-only pilot before proposing a wider rollout. Related reading includes <Link className="text-accent underline" href="/blog/first-workflow">which workflow to automate first</Link> and the <Link className="text-accent underline" href="/blog">Insights guides</Link>. You can also <Link className="text-accent underline" href="/contact">Discuss Your Project</Link>.</p>
      <ContactCta />
      <FaqList items={faqs} />
    </>
  );
}

import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionIntro from "@/components/sections/home/SectionIntro";

const steps = [
  {
    title: "Audit",
    description:
      "Walk us through one repetitive task. Together we identify what’s worth automating first.",
  },
  {
    title: "Build",
    link: { href: "/solutions", label: "Explore Logixyn solutions" },
    description:
      "We set up or build your agents and connect them to the systems you already use: phone, email, calendar, CRM.",
  },
  {
    title: "Run",
    description:
      "Your AI goes live. We monitor it, fix issues, and make sure it keeps doing the job.",
  },
  {
    title: "Improve",
    link: { href: "/ai-partnership", label: "Explore ongoing AI support" },
    description:
      "As your business grows, we add new automations and keep your AI sharp. Our monthly AI partnership keeps it all running and improving.",
  },
];

export default function Process() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro eyebrow="How it works" title="From first conversation to AI that runs itself." />
        <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.07} className="h-full">
              <div className="flex h-full flex-col bg-surface-muted p-6">
                <span className="font-heading text-4xl font-bold text-accent/40">0{i + 1}</span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
                {step.link && (
                  <Link href={step.link.href} className="mt-auto pt-5 text-sm font-semibold text-accent hover:underline">
                    {step.link.label}
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 text-lg text-ink">No tech team needed. One partner, start to finish.</p>
        </Reveal>
      </div>
    </section>
  );
}

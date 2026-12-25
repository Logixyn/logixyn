"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";

const faqs = [
  {
    question: "Do I need to be tech-savvy to work with you?",
    answer:
      "No. We handle the setup, the connections, and the upkeep. You tell us what's eating your time, and we take it from there.",
  },
  {
    question: "What does the discovery consultation include?",
    answer:
      "Bring one repetitive task to a free 30-minute call. We’ll discuss what’s worth automating first. Schedule a consultation on the contact page.",
  },
  {
    question: "How much of my time does this take?",
    answer:
      "The initial consultation takes 30 minutes. Time for a project depends on the task, your tools and the people involved.",
  },
  {
    question: "Will AI work with the tools we already use?",
    answer:
      "It depends on access and compatibility. We check the tools involved and discuss alternatives if a connection is unavailable.",
  },
  {
    question: "Do you work with nonprofits?",
    answer:
      "Yes. We scope projects to fit nonprofit budgets and focus on work that frees up staff time for your mission.",
  },
  {
    question: "How much does it cost?",
    answer:
      "The 30-minute consultation is free. A detailed roadmap and implementation are separate paid services.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Ongoing support is optional. Monitoring, fixes, training and review schedules depend on the agreement.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Before connecting systems, define access limits, review permissions and agree on retention. Keep sensitive information out of the public forms.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="border-t border-line py-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Questions we hear a lot.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
              Still not answered? Ask us on your initial consultation call. We&apos;re happy
              to talk through your specific situation.
            </p>
          </Reveal>

          <div>
            {faqs.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 0.03}>
                <div className="border-t border-line last:border-b">
                  <button
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-heading text-base font-semibold sm:text-lg"
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                  >
                    {faq.question}
                    <Plus
                      size={20}
                      className={`shrink-0 text-accent transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}
                      aria-hidden
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-96 pb-5" : "max-h-0"}`}
                  >
                    <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

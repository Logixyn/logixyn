"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";
import { homepageFaqs } from "@/lib/homepage-faqs";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = homepageFaqs;

  return (
    <section id="faq" className="border-t border-line py-section">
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

import Link from "next/link";
import { ChevronDown } from "lucide-react";

/** `link` shows below the answer and stays out of the structured data. */
export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

/** Accessible FAQ accordion (native <details>) with FAQPage structured data. */
export default function FaqList({
  items,
  title = "Common questions",
  includeJsonLd = true,
}: {
  items: FaqItem[];
  title?: string;
  includeJsonLd?: boolean;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="py-section">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown size={18} aria-hidden className="shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-base leading-relaxed text-muted">{f.a}</p>
              {f.link ? (
                <Link href={f.link.href} className="mt-3 inline-block text-accent underline underline-offset-4">
                  {f.link.label}
                </Link>
              ) : null}
            </details>
          ))}
        </div>
      </div>
      {includeJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      ) : null}
    </section>
  );
}

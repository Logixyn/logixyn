import Reveal from "@/components/Reveal";
import SectionIntro from "./SectionIntro";

const reasons = [
  {
    title: "Endless demos, nothing deployed.",
    body: "Vendors sell a tool and leave you to set it up.",
  },
  {
    title: "No time, no tech team.",
    body: "You're busy running the business you already have.",
  },
  {
    title: "Off-the-shelf tools don't fit.",
    body: "Generic AI doesn't know how your business actually works.",
  },
];

export default function WhyStall() {
  return (
    <section className="border-y border-band-line bg-band-bg py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro eyebrow="Why AI projects stall" title="Why most small businesses never get AI running." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06} className="h-full">
              <div className="h-full rounded-card border border-band-line bg-band-card p-7">
                <span className="font-heading text-3xl font-bold text-accent/40">0{i + 1}</span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-ink">
            We do the setup, the connections, and the upkeep.{" "}
            <strong className="text-accent">
              Your time commitment: a few hours in the first week while we
              learn how you work.
            </strong>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

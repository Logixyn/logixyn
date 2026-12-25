import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import SectionIntro from "./SectionIntro";

const paths = [
  {
    title: "Ready-made AI agents",
    body: "Proven agents like Logixyn Voice AI and our email agent, set up for your business in days.",
    best: "A fast, low-risk first win.",
  },
  {
    title: "Customized agents",
    body: "Our agents tailored to your workflows, tools, and voice.",
    best: "Teams with specific processes.",
  },
  {
    title: "Fully custom AI & software",
    body: "Systems built from scratch around your operation.",
    best: "Unique problems no off-the-shelf tool solves.",
  },
];

export default function ThreePaths() {
  return (
    <section className="border-y border-band-line bg-band-bg py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro eyebrow="Three ways to work with us" title="Start where you are. Grow from there." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {paths.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="flex h-full flex-col rounded-card border border-band-line bg-band-card p-7">
                <span className="font-heading text-sm font-semibold text-accent">Path {i + 1}</span>
                <h3 className="mt-3 font-heading text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
                <p className="mt-auto pt-6 text-sm">
                  <span className="font-semibold">Best for:</span>{" "}
                  <span className="text-muted">{p.best}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap items-center gap-5">
          <p className="text-lg text-ink">Not sure which fits? That&apos;s what the free audit is for.</p>
          <AuditButton href="#audit" variant="accent" />
        </Reveal>
      </div>
    </section>
  );
}

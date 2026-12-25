import { ShieldCheck, Eye, Lock, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionIntro from "./SectionIntro";

const promises = [
  {
    icon: ShieldCheck,
    title: "You approve before it talks to customers.",
    body: "Every agent starts in approval mode. It drafts, you approve. It goes fully automatic only when you say so.",
  },
  {
    icon: Eye,
    title: "You see everything it does.",
    body: "Every message and action is logged, and you get a monthly report.",
  },
  {
    icon: Lock,
    title: "Your data stays yours.",
    body: "Agents only get the access their job needs. If you ever leave, we hand over your data and setup notes.",
  },
  {
    icon: MapPin,
    title: "One local partner.",
    body: "No ticket queue. You work with the same Charlotte team from audit to launch to support.",
  },
];

export default function Promises() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro eyebrow="Our promises" title="Trying AI shouldn't feel like a risk." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="flex h-full gap-5 rounded-card border border-line bg-surface-muted p-6 sm:p-7">
                <p.icon size={24} className="mt-0.5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
                <div>
                  <h3 className="font-heading text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

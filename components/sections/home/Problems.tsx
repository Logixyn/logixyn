import { PhoneMissed, Clock, CalendarX, FileStack } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionIntro from "./SectionIntro";

const pains = [
  {
    icon: PhoneMissed,
    title: "Missed calls go to competitors.",
    body: "A call comes in after hours, nobody answers, and the customer calls the next company.",
  },
  {
    icon: Clock,
    title: "Leads wait until morning.",
    body: "A form fills at 9 PM. By the time you reply, they've moved on.",
  },
  {
    icon: CalendarX,
    title: "No-shows and endless rescheduling.",
    body: "Hours every week booking, confirming, and chasing appointments.",
  },
  {
    icon: FileStack,
    title: "Invoices and admin pile up.",
    body: "Payment reminders slip, and your team retypes the same info into three systems.",
  },
];

export default function Problems() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="The problem"
          title="You know AI could help. You don't have time to figure out how."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {pains.map((p, i) => (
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
        <Reveal>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-ink">
            We close that gap. We find where AI saves you the most time and
            money, then build it into your day-to-day so it just works.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

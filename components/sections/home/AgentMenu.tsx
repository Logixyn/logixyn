import {
  PhoneCall,
  Mail,
  Zap,
  CalendarCheck,
  Receipt,
  Star,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import SectionIntro from "./SectionIntro";

type Agent = {
  icon: LucideIcon;
  name: string;
  job: string;
  connects: string;
  outcome: string;
  ready: boolean;
};

const agents: Agent[] = [
  {
    icon: PhoneCall,
    name: "AI receptionist (Logixyn Voice AI)",
    job: "Answers every call, books appointments, and routes urgent calls.",
    connects: "Phone, calendar, SMS, CRM",
    outcome: "No more missed calls",
    ready: true,
  },
  {
    icon: Mail,
    name: "Email agent",
    job: "Reads every inbound email and sends the right reply.",
    connects: "Gmail / Outlook, CRM",
    outcome: "Inbox handled in seconds",
    ready: true,
  },
  {
    icon: Zap,
    name: "Lead follow-up agent",
    job: "Replies to new leads within minutes and books the call.",
    connects: "Website forms, email, SMS, calendar",
    outcome: "No lead waits until morning",
    ready: false,
  },
  {
    icon: CalendarCheck,
    name: "Booking & reminder agent",
    job: "Confirms, reschedules, and reminds.",
    connects: "Calendar, SMS, email",
    outcome: "Fewer no-shows",
    ready: false,
  },
  {
    icon: Receipt,
    name: "Invoice reminder agent",
    job: "Sends polite payment reminders on schedule.",
    connects: "Accounting tool or Sheets, email",
    outcome: "Get paid sooner",
    ready: false,
  },
  {
    icon: Star,
    name: "Review request agent",
    job: "Asks happy customers for a Google review.",
    connects: "Email, SMS, Google Business Profile",
    outcome: "More reviews, problems caught early",
    ready: false,
  },
  {
    icon: MessagesSquare,
    name: "Customer support agent",
    job: "Answers common questions from your own docs.",
    connects: "Website chat, email",
    outcome: "Faster answers, day and night",
    ready: false,
  },
];

export default function AgentMenu() {
  return (
    <section id="agents" className="py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro
          eyebrow="AI agents"
          title="Pick the job that costs you the most. We'll build an AI agent to handle it."
        >
          One agent, one job, set up for your tools, your rules, and your tone of voice.
        </SectionIntro>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((a, i) => (
            <Reveal key={a.name} delay={(i % 3) * 0.06} className="h-full">
              <div className="flex h-full flex-col rounded-card border border-line bg-surface-muted p-6">
                <div className="flex items-start justify-between gap-3">
                  <a.icon size={24} className="text-accent" strokeWidth={1.75} aria-hidden />
                  <span
                    className={`rounded-pill px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      a.ready ? "bg-accent text-surface" : "border border-line text-muted"
                    }`}
                  >
                    {a.ready ? "Ready now" : "Built for you"}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">{a.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.job}</p>
                <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Connects to</dt>
                    <dd className="mt-0.5">{a.connects}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Outcome</dt>
                    <dd className="mt-0.5 font-semibold text-accent">{a.outcome}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-6">
                  <AuditButton href="#audit" variant="outline" className="w-full px-4 text-xs sm:text-sm" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-ink">
            Have a different job in mind? Tell us on your audit call. If it can
            be automated, we&apos;ll build it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { ClipboardCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";

// The form is disabled; the section points to the free audit.
export default function ReadinessChecklist() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid items-center gap-10 rounded-card border border-line bg-surface-muted p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <ClipboardCheck size={28} className="text-accent" strokeWidth={1.75} aria-hidden />
              <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                Is your business ready for AI? Find out in 3 minutes.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Answer 10 quick questions and get your AI readiness score, plus
                the first three places AI could save you time. Free, and no
                sales call required.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <fieldset disabled className="flex flex-col gap-3 opacity-60" aria-describedby="checklist-soon">
                <input
                  type="text"
                  placeholder="Name"
                  aria-label="Name"
                  className="min-h-[44px] rounded-card border border-line bg-surface px-4 text-sm"
                />
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  className="min-h-[44px] rounded-card border border-line bg-surface px-4 text-sm"
                />
                <button type="button" className="min-h-[44px] rounded-pill bg-line px-6 text-sm font-semibold text-muted">
                  Get my free checklist
                </button>
              </fieldset>
              <p id="checklist-soon" className="text-sm text-muted">
                The checklist is coming soon. Want answers now? Bring one task to a free 30-minute audit.
              </p>
              <AuditButton href="#audit" variant="outline" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

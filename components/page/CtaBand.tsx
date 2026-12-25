import AuditButton from "@/components/AuditButton";
import VoiceCallButton from "@/components/VoiceCallButton";

export default function CtaBand({
  title = "See where AI fits in your business.",
  text = "30 minutes, one repetitive task, no obligation.",
  voice = false,
  auditHref,
}: {
  title?: string;
  text?: string;
  voice?: boolean;
  auditHref?: string;
}) {
  return (
    <section className="pb-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-card border border-line bg-surface-muted p-10 text-center sm:p-14">
          <h2 className="font-heading text-2xl font-bold sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">{text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <AuditButton href={auditHref} variant="accent" />
            {voice && <VoiceCallButton />}
          </div>
        </div>
      </div>
    </section>
  );
}

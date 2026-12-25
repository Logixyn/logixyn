import Reveal from "@/components/Reveal";

export default function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line py-section">
      <div aria-hidden className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="animate-orb absolute -top-32 right-[10%] h-[400px] w-[400px] rounded-full bg-accent/15 blur-[140px]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">{title}</h1>
          {children && (
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
              {children}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

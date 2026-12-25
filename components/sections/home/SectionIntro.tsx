import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

export default function SectionIntro({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h2>
      {children && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {children}
        </p>
      )}
    </Reveal>
  );
}

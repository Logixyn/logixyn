import Link from "next/link";
import { ArrowRight } from "lucide-react";


const styles = {
  primary:
    "btn-shine bg-ink text-surface hover:bg-accent hover:shadow-[0_8px_32px_var(--color-accent-soft)]",
  accent: "bg-accent text-surface hover:bg-accent-strong",
  outline: "border border-line text-ink hover:border-accent hover:text-accent",
};

export default function AuditButton({
  variant = "primary",
  label = "Discuss Your Project",
  className = "",
  href = "/contact",
}: {
  variant?: keyof typeof styles;
  label?: string;
  className?: string;
  href?: string;
}) {
  // Native fragments respect the sticky header offset on same-page jumps.
  const Anchor = href.startsWith("#") ? "a" : Link;
  return (
    <Anchor
      href={href}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-pill px-7 py-3.5 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {label}
      <ArrowRight size={16} aria-hidden />
    </Anchor>
  );
}

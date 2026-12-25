import { useId } from "react";

/**
 * The Logixyn mark — an X of four arms radiating from a central node.
 * Inlined as SVG (rather than an <img> from /public/brand) so it inherits
 * theme colors and costs no extra request. Source of truth for the geometry
 * is scripts/build-logo.mjs; keep the two in sync if the mark changes.
 */
export default function LogoMark({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const gradient = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-strong)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke={"url(#" + gradient + ")"}
        strokeWidth={38}
        strokeLinecap="round"
      >
        <path d="M199.4,199.4 L137.2,137.2" />
        <path d="M312.6,199.4 L374.8,137.2" />
        <path d="M199.4,312.6 L137.2,374.8" />
        <path d="M312.6,312.6 L374.8,374.8" />
      </g>
      <circle cx={256} cy={256} r={40} fill={"url(#" + gradient + ")"} />
    </svg>
  );
}

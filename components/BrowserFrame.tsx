import type { ReactNode } from "react";

type BrowserFrameProps = {
  children: ReactNode;
  /** Text shown in the fake address bar. */
  label?: string;
  className?: string;
};

/**
 * Browser-chrome frame for product visuals. Drop a real screenshot
 * (next/image or <img>) in as children to replace the placeholder art.
 */
export default function BrowserFrame({ children, label = "Private client dashboard", className }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-card border border-dark-line bg-dark-card ${className ?? ""}`}
    >
      <div className="flex items-center gap-3 border-b border-dark-line bg-surface-muted px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-pill bg-dark-line" />
          <span className="h-2.5 w-2.5 rounded-pill bg-dark-line" />
          <span className="h-2.5 w-2.5 rounded-pill bg-accent/60" />
        </span>
        <span className="flex-1 truncate rounded-pill bg-surface px-3 py-1 text-[11px] font-medium text-muted">
          {label}
        </span>
      </div>
      <div className="relative aspect-[16/10]">{children}</div>
    </div>
  );
}

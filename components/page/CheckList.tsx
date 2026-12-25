import { CheckCircle2 } from "lucide-react";

export default function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-muted">
          <CheckCircle2 size={18} className="mt-1 shrink-0 text-accent" strokeWidth={2} aria-hidden />
          {i}
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/*
 * Long-form content blocks for blog posts and guides. Plain strings and
 * { h2 } blocks cover simple posts; guides also use lists, tables and FAQs.
 */

export type GuideInline =
  | string
  | { text: string; href: string }
  | { strong: string }
  | { code: string };

export type GuideRich = string | GuideInline[];

export type GuideBlock =
  | GuideRich
  | { h2: string }
  | { h3: string }
  | { ul: GuideRich[] }
  | { ol: GuideRich[] }
  | { checklist: GuideRich[] }
  | { faq: GuideFaq[] }
  | { table: { caption?: string; headers: string[]; rows: string[][] } };

export type GuideFaq = { q: string; a: string };

const linkClass = "text-accent underline underline-offset-4 hover:text-accent-strong";

export function renderRich(value: GuideRich): ReactNode {
  if (typeof value === "string") return value;
  return value.map((part, i) => {
    if (typeof part === "string") return <Fragment key={i}>{part}</Fragment>;
    if ("href" in part) {
      return part.href.startsWith("/") ? (
        <Link key={i} href={part.href} className={linkClass}>{part.text}</Link>
      ) : (
        <a key={i} href={part.href} className={linkClass} rel="noopener noreferrer">{part.text}</a>
      );
    }
    if ("strong" in part) return <strong key={i} className="font-semibold text-ink">{part.strong}</strong>;
    return (
      <code key={i} className="rounded border border-line bg-surface-muted px-1.5 py-0.5 text-[0.9em] text-ink">
        {part.code}
      </code>
    );
  });
}

/** Renders guide blocks with the blog article's existing typography classes. */
export default function GuideBody({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted">
      {blocks.map((b, i) => {
        if (typeof b === "string" || Array.isArray(b)) return <p key={i}>{renderRich(b)}</p>;
        if ("h2" in b) return <h2 key={i} className="pt-6 font-heading text-2xl font-bold text-ink">{b.h2}</h2>;
        if ("h3" in b) return <h3 key={i} className="pt-3 font-heading text-xl font-semibold text-ink">{b.h3}</h3>;
        if ("ul" in b) {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6">
              {b.ul.map((item, j) => <li key={j}>{renderRich(item)}</li>)}
            </ul>
          );
        }
        if ("ol" in b) {
          return (
            <ol key={i} className="list-decimal space-y-2 pl-6">
              {b.ol.map((item, j) => <li key={j}>{renderRich(item)}</li>)}
            </ol>
          );
        }
        if ("checklist" in b) {
          return (
            <ul key={i} className="space-y-2">
              {b.checklist.map((item, j) => (
                <li key={j} className="flex gap-3">
                  <span aria-hidden className="mt-1 inline-block h-4 w-4 shrink-0 rounded border border-accent" />
                  <span>{renderRich(item)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if ("faq" in b) {
          return (
            <Fragment key={i}>
              <h2 className="pt-6 font-heading text-2xl font-bold text-ink">Frequently asked questions</h2>
              {b.faq.map((f) => (
                <Fragment key={f.q}>
                  <h3 className="pt-3 font-heading text-xl font-semibold text-ink">{f.q}</h3>
                  <p>{f.a}</p>
                </Fragment>
              ))}
            </Fragment>
          );
        }
        const { caption, headers, rows } = b.table;
        return (
          <div key={i} role="region" aria-label={caption ?? headers.join(", ")} tabIndex={0} className="overflow-x-auto rounded-card border border-line">
            <table className={`w-full border-collapse text-left text-base ${headers.length > 2 ? "min-w-[32rem]" : ""}`}>
              {caption ? <caption className="px-4 py-3 text-left text-sm text-muted">{caption}</caption> : null}
              <thead className="bg-surface-muted">
                <tr>
                  {headers.map((h, j) => (
                    <th key={j} scope="col" className="border-b border-line px-4 py-3 font-semibold text-ink">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, r) => (
                  <tr key={r} className="border-b border-line last:border-b-0">
                    {row.map((cell, c) => (
                      <td key={c} className="px-4 py-3 align-top">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

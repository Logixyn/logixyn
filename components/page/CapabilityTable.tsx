import Link from "next/link";

export type CapabilityTableCell = string | { href: string; label: string };

/** Scannable capability or decision table using existing card and border classes. */
export default function CapabilityTable({
  headers,
  rows,
  label,
  embedded = false,
}: {
  headers: string[];
  rows: CapabilityTableCell[][];
  label: string;
  embedded?: boolean;
}) {
  const table = (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto rounded-card border border-line"
    >
      <table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
        <thead className="bg-surface-muted">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="border-b border-line px-3 py-3 font-semibold break-words text-ink sm:px-4"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-line last:border-b-0">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-3 align-top break-words text-muted sm:px-4">
                  {typeof cell === "string" ? (
                    cell
                  ) : (
                    <Link className="text-accent underline underline-offset-4" href={cell.href}>
                      {cell.label}
                    </Link>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (embedded) {
    return <div className="mt-10">{table}</div>;
  }

  return <section className="mx-auto max-w-5xl px-5 py-section">{table}</section>;
}

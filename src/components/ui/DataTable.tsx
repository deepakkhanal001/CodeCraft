"use client";

import { Children, useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ReactNode } from "react";

type Row = (string | ReactNode)[];

function cellToText(cell: string | ReactNode): string {
  if (typeof cell === "string" || typeof cell === "number") {
    return String(cell).toLowerCase();
  }
  return "";
}

export function DataTable({
  headers,
  rows,
  caption,
  filterable = false,
  codeColumns = [],
  filterPlaceholder = "Filter table\u2026",
}: {
  headers: string[];
  rows: Row[];
  caption?: string;
  filterable?: boolean;
  codeColumns?: number[];
  filterPlaceholder?: string;
}) {
  const [query, setQuery] = useState("");

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      row.some((cell) => cellToText(cell).includes(q))
    );
  }, [rows, query]);

  return (
    <div className="my-5">
      {filterable && (
        <div className="relative mb-3">
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted2)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={filterPlaceholder}
            aria-label={`Filter ${caption ?? "table"}`}
            className="input h-10 w-full max-w-sm pl-9"
          />
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b border-[var(--border)]">
              {headers.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className="whitespace-nowrap border-b border-[var(--border)] bg-[var(--surface2)] px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.08em] text-[var(--primary)]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, ri) => (
              <tr
                key={ri}
                className="border-b border-[var(--border)] transition-colors duration-150 last:border-b-0 odd:bg-[var(--surface)] even:bg-[var(--surface2)]/50 hover:bg-[var(--primary-soft)]/60"
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className="px-4 py-3 align-top text-[13px] leading-relaxed text-[var(--text)]"
                  >
                    {codeColumns.includes(ci) ? (
                      <code className="whitespace-nowrap rounded-md bg-[var(--primary-soft)] px-1.5 py-0.5 font-mono text-[12px] font-semibold text-[var(--primary)]">
                        {Children.toArray(cell)}
                      </code>
                    ) : ci === 0 ? (
                      <span className="font-semibold text-[var(--text)]">
                        {Children.toArray(cell)}
                      </span>
                    ) : (
                      <span className="text-[var(--text-secondary)]">
                        {Children.toArray(cell)}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {query.trim() && visibleRows.length === 0 && (
          <p className="px-4 py-6 text-center text-sm text-[var(--muted)]">
            No rows match &quot;{query.trim()}&quot;.
          </p>
        )}
      </div>
    </div>
  );
}

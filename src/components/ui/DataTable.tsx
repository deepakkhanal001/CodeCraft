import type { ReactNode } from "react";

export function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | ReactNode)[][];
}) {
  return (
    <div className="my-5 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
      <table className="w-full min-w-[560px] border-collapse text-sm">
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
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className="border-b border-[var(--border)] transition-colors duration-150 last:border-b-0 odd:bg-[var(--surface)] even:bg-[var(--surface2)]/50 hover:bg-[var(--primary-soft)]/60"
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className="px-4 py-3 align-top text-[13px] leading-relaxed text-[var(--text)]"
                >
                  {ci === 0 ? (
                    <span className="font-semibold text-[var(--text)]">
                      {cell}
                    </span>
                  ) : (
                    <span className="text-[var(--text-secondary)]">{cell}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { highlightCss, highlightHtml } from "@/lib/highlight";
import { copyText } from "@/lib/clipboard";

export function SyntaxBox({
  title,
  children,
  lang = "css",
}: {
  title: string;
  children: string;
  lang?: "css" | "html" | "text";
}) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const displayCode = children.replace(/\n$/, "");

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const copyCode = async () => {
    const ok = await copyText(children);
    if (!ok) return;
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1600);
  };

  const html =
    lang === "html"
      ? highlightHtml(displayCode)
      : lang === "css"
        ? highlightCss(displayCode)
        : null;

  const lineCount = displayCode.split("\n").length;

  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-white/5 bg-[var(--code-head)] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="truncate text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">
            {title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:inline">
            syntax
          </span>
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 text-[11px] font-bold text-slate-400 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            aria-label={`Copy syntax example: ${title}`}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>
      <div className="code-shell">
        <div className="code-gutter" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i} className="code-line-num">
              {i + 1}
            </span>
          ))}
        </div>
        <pre className="code-body">
          {html ? (
            <code dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <code>{displayCode}</code>
          )}
        </pre>
      </div>
    </div>
  );
}

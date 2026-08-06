"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Eye, EyeOff } from "lucide-react";
import { highlightCss, highlightHtml } from "@/lib/highlight";

const PLACEHOLDER = "/* No separate CSS needed for inline styles. */";

export function CodeBlock({
  html,
  css,
  title,
  index,
}: {
  html: string;
  css?: string;
  title: string;
  index: number;
}) {
  const [showCode, setShowCode] = useState(true);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasHtml = html && html !== PLACEHOLDER;
  const hasCss = css && css !== PLACEHOLDER;

  const displayHtml = html.replace(/\n$/, "");
  const displayCss = css?.replace(/\n$/, "") ?? "";
  const htmlLineCount = displayHtml.split("\n").length;
  const cssLineCount = displayCss ? displayCss.split("\n").length : 0;

  const fullSrc = `<!DOCTYPE html><html><head><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:system-ui,sans-serif;padding:20px;line-height:1.5}${css ?? ""}</style></head><body>${html}</body></html>`;

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const copyCode = async () => {
    const cssPart = hasCss ? `\n\n/* CSS */\n${css}` : "";
    await navigator.clipboard.writeText(
      `<!-- HTML -->\n${html}${cssPart}`
    );
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      className="card card-hover my-6 overflow-hidden"
      role="region"
      aria-label={`Code example: ${title}`}
      tabIndex={0}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface2)] px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)] text-[10px] font-black text-white">
            {String(index).padStart(2, "0")}
          </span>
          <span className="truncate text-sm font-bold text-[var(--text)]">
            {title}
          </span>
          {(hasHtml || hasCss) && (
            <span className="ml-1 hidden shrink-0 items-center gap-1.5 sm:inline-flex">
              {hasHtml && (
                <span className="chip h-5 px-2 text-[10px] font-bold tracking-wider text-[var(--muted2)]">
                  HTML
                </span>
              )}
              {hasCss && (
                <span className="chip h-5 px-2 text-[10px] font-bold tracking-wider text-[var(--muted2)]">
                  CSS
                </span>
              )}
            </span>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            aria-expanded={showCode}
            className="btn btn-soft btn-sm"
          >
            {showCode ? <EyeOff size={13} /> : <Eye size={13} />}
            {showCode ? "Hide Code" : "Show Code"}
          </button>
          <button type="button" onClick={copyCode} className="btn btn-soft btn-sm">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
          </button>
        </div>
      </div>

      {/* Code Display */}
      {showCode && (
        <div className="border-t border-[var(--border)]">
          {hasHtml && (
            <div>
              <div className="flex items-center gap-2 border-b border-white/5 bg-[var(--code-head)] px-4 py-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  HTML
                </span>
              </div>
              <div className="code-shell">
                <div className="code-gutter" aria-hidden="true">
                  {Array.from({ length: htmlLineCount }, (_, i) => (
                    <span key={i} className="code-line-num">
                      {i + 1}
                    </span>
                  ))}
                </div>
                <pre className="code-body">
                  <code
                    dangerouslySetInnerHTML={{
                      __html: highlightHtml(displayHtml),
                    }}
                  />
                </pre>
              </div>
            </div>
          )}
          {hasCss && (
            <div>
              <div className="flex items-center gap-2 border-b border-white/5 bg-[var(--code-head)] px-4 py-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  CSS
                </span>
              </div>
              <div className="code-shell">
                <div className="code-gutter" aria-hidden="true">
                  {Array.from({ length: cssLineCount }, (_, i) => (
                    <span key={i} className="code-line-num">
                      {i + 1}
                    </span>
                  ))}
                </div>
                <pre className="code-body">
                  <code
                    dangerouslySetInnerHTML={{
                      __html: highlightCss(displayCss),
                    }}
                  />
                </pre>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Live Output */}
      <div className="border-t border-[var(--border)]">
        <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--surface2)] px-4 py-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--muted2)]">
            Live Output
          </span>
        </div>
        <iframe
          srcDoc={fullSrc}
          className="block h-52 w-full border-none bg-white"
          loading="lazy"
          title={title}
          sandbox="allow-scripts"
        />
      </div>
    </div>
  );
}

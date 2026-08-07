"use client";

import { useMemo } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PREVIEW_SANDBOX,
  buildPreviewDocument,
  previewUrl,
} from "@/lib/preview";

export function PreviewFrame({
  html,
  css = "",
  js = "",
  title,
  url,
  srcDoc,
  className,
  iframeClassName = "h-52",
}: {
  html?: string;
  css?: string;
  js?: string;
  title: string;
  url?: string;
  srcDoc?: string;
  className?: string;
  iframeClassName?: string;
}) {
  const documentSrc = useMemo(
    () => srcDoc ?? buildPreviewDocument({ html: html ?? "", css, js, title }),
    [srcDoc, html, css, js, title]
  );

  return (
    <div
      className={cn(
        "overflow-hidden bg-[var(--code-head)]",
        className
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-[var(--border)] bg-[var(--surface2)] px-3 py-2">
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"
        />
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"
        />
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full bg-[#28c840]"
        />
        <div className="ml-2 flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-md bg-[var(--code-bg)] px-2.5">
          <Lock size={9} className="shrink-0 text-[var(--muted2)]" />
          <span className="truncate font-mono text-[10px] text-[var(--muted)]">
            {url ?? previewUrl(title)}
          </span>
        </div>
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--muted2)] sm:inline">
          Sandboxed
        </span>
      </div>
      <iframe
        srcDoc={documentSrc}
        title={`Live preview: ${title}`}
        loading="lazy"
        sandbox={PREVIEW_SANDBOX}
        className={cn(
          "block w-full border-none bg-white",
          iframeClassName
        )}
      />
    </div>
  );
}

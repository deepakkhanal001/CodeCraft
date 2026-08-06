"use client";

import { useCallback, useState } from "react";
import { Play } from "lucide-react";

export type PlaygroundPreset = {
  name: string;
  html: string;
  css?: string;
  js?: string;
};

const RESET_CSS =
  "*{box-sizing:border-box;margin:0;padding:0}body{font-family:system-ui,sans-serif;padding:20px;line-height:1.6;color:#333}";

const TABS = [
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
  { id: "js", label: "JS" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const editorClass =
  "scrollbar-thin w-full min-h-[200px] resize-y border-none bg-transparent p-4 font-mono text-[13px] leading-7 text-[var(--code-text)] caret-[var(--primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]";

function buildSrc(html: string, css: string, js: string): string {
  return `<!DOCTYPE html><html><head><style>${RESET_CSS}${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
}

export function Playground({
  presets,
  defaultCss = "",
  defaultJs = "",
}: {
  presets: PlaygroundPreset[];
  defaultCss?: string;
  defaultJs?: string;
}) {
  const initialHtml = presets[0]?.html ?? "";
  const initialCss = presets[0]?.css ?? defaultCss;
  const initialJs = presets[0]?.js ?? defaultJs;

  const [activePreset, setActivePreset] = useState(0);
  const [tab, setTab] = useState<TabId>("html");
  const [htmlCode, setHtmlCode] = useState(initialHtml);
  const [cssCode, setCssCode] = useState(initialCss);
  const [jsCode, setJsCode] = useState(initialJs);
  const [previewSrc, setPreviewSrc] = useState(() =>
    buildSrc(initialHtml, initialCss, initialJs)
  );

  const run = useCallback(() => {
    setPreviewSrc(buildSrc(htmlCode, cssCode, jsCode));
  }, [htmlCode, cssCode, jsCode]);

  const loadPreset = (idx: number) => {
    setActivePreset(idx);
    setHtmlCode(presets[idx].html);
    setCssCode(presets[idx].css ?? defaultCss);
    setJsCode(presets[idx].js ?? defaultJs);
    setTab("html");
  };

  const activeCode =
    tab === "html" ? htmlCode : tab === "css" ? cssCode : jsCode;
  const setActiveCode = (v: string) =>
    tab === "html"
      ? setHtmlCode(v)
      : tab === "css"
        ? setCssCode(v)
        : setJsCode(v);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      run();
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] shadow-sm">
      {/* Presets + Run */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[var(--code-head)] px-4 py-3">
        <span className="mr-1 hidden text-[11px] font-extrabold uppercase tracking-wider text-slate-400 sm:inline">
          Presets:
        </span>
        {presets.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => loadPreset(i)}
            aria-pressed={activePreset === i}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
              activePreset === i
                ? "bg-[var(--btn-primary)] text-white shadow-sm"
                : "text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {p.name}
          </button>
        ))}
        <button
          type="button"
          onClick={run}
          className="ml-auto inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--btn-primary)] px-3.5 text-xs font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
        >
          <Play size={12} />
          Run
        </button>
      </div>

      {/* Language tabs */}
      <div
        className="flex items-end gap-1 border-b border-white/10 px-2 pt-2"
        role="tablist"
        aria-label="Editor language"
      >
        {TABS.map((t) => {
          const count =
            t.id === "html"
              ? htmlCode.split("\n").length
              : t.id === "css"
                ? cssCode.split("\n").length
                : jsCode.split("\n").length;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`playground-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`playground-panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 px-3.5 py-2 text-xs font-bold transition-colors ${
                tab === t.id
                  ? "border-white/10 bg-[var(--code-bg)] text-white"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {t.label}
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editor */}
      <textarea
        key={tab}
        role="tabpanel"
        id={`playground-panel-${tab}`}
        aria-labelledby={`playground-tab-${tab}`}
        value={activeCode}
        onChange={(e) => setActiveCode(e.target.value)}
        onKeyDown={onKeyDown}
        spellCheck={false}
        aria-label={`${tab.toUpperCase()} editor`}
        className={editorClass}
      />

      {/* Preview */}
      <div className="border-t border-white/10">
        <div className="flex items-center justify-between gap-2 bg-[var(--code-head)] px-4 py-2.5">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
            Live Preview
          </span>
          <span className="hidden text-[10px] text-slate-500 sm:inline">
            Ctrl/&#8984; + Enter to run
          </span>
        </div>
        <iframe
          srcDoc={previewSrc}
          className="h-[320px] w-full border-none bg-white"
          sandbox="allow-scripts"
          title="Playground Live Preview"
        />
      </div>
    </div>
  );
}

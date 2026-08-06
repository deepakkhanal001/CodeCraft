import { Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px]">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] shadow-xl">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-white/5 bg-[var(--code-head)] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#f87171]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#fbbf24]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#34d399]" aria-hidden="true" />
          <span className="ml-3 flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white/5 px-2.5 text-[10px] font-semibold text-slate-400">
            <span className="truncate">codecraft.dev</span>
          </span>
        </div>

        {/* Split: code + result */}
        <div className="grid grid-cols-[1.15fr_1fr]">
          <div className="code-pre border-r border-white/5 p-4 text-[11px] leading-relaxed">
            <code>
              <span className="tok-comment">&lt;!-- hero --&gt;</span>
              {"\n"}
              <span className="tok-tag">&lt;div</span> <span className="tok-attr">class</span>
              <span className="tok-punct">=</span>
              <span className="tok-string">&quot;card&quot;</span>
              <span className="tok-tag">&gt;</span>
              {"\n"}
              <span className="tok-tag">&nbsp;&nbsp;&lt;h1&gt;</span>
              <span className="tok-string">Hello!</span>
              <span className="tok-tag">&lt;/h1&gt;</span>
              {"\n"}
              <span className="tok-tag">&nbsp;&nbsp;&lt;p&gt;</span>
              <span className="tok-string">Built with CSS</span>
              <span className="tok-tag">&lt;/p&gt;</span>
              {"\n"}
              <span className="tok-tag">&nbsp;&nbsp;&lt;button&gt;</span>
              <span className="tok-string">Start</span>
              <span className="tok-tag">&lt;/button&gt;</span>
              {"\n"}
              <span className="tok-tag">&lt;/div&gt;</span>
              {"\n\n"}
              <span className="tok-selector">.card</span> <span className="tok-punct">{"{"}</span>
              {"\n"}
              <span className="tok-property">&nbsp;&nbsp;padding</span>
              <span className="tok-punct">:</span> <span className="tok-number">1rem</span>
              <span className="tok-punct">;</span>
              {"\n"}
              <span className="tok-property">&nbsp;&nbsp;border-radius</span>
              <span className="tok-punct">:</span> <span className="tok-number">12px</span>
              <span className="tok-punct">;</span>
              {"\n"}
              <span className="tok-punct">{"}"}</span>
            </code>
          </div>

          {/* Rendered result */}
          <div className="flex items-center justify-center bg-[var(--surface)] p-4">
            <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface2)]/60 p-3.5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--btn-primary)] text-[10px] font-black text-white shadow-sm">
                  CC
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[var(--text)]">
                    CodeCraft
                  </p>
                  <p className="truncate text-[10px] font-semibold text-[var(--muted2)]">
                    HTML + CSS Course
                  </p>
                </div>
              </div>
              <div className="mb-2 h-1.5 rounded-full bg-[var(--surface3)]" />
              <div className="mb-3 h-1.5 w-3/4 rounded-full bg-[var(--surface3)]" />
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-[var(--primary-soft)] px-2 py-1 text-[10px] font-bold text-[var(--primary)]">
                  <Sparkles size={10} />
                  CSS
                </span>
                <span className="btn btn-primary btn-sm">Start Learning</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

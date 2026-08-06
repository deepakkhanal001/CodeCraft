"use client";

import { cn } from "@/lib/utils";

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md border border-[var(--primary)]/10 bg-[var(--primary-soft)] px-1.5 py-0.5 font-mono text-[0.85em] font-semibold text-[var(--primary)]">
      {children}
    </code>
  );
}

export function LessonTag({ module, num }: { module: string; num: number }) {
  return (
    <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--primary)]">
      Module {num} &middot; {module}
    </span>
  );
}

export function LessonHeading({
  chapter,
  title,
}: {
  chapter: string;
  title: string;
}) {
  return (
    <h2 className="mb-4 text-3xl font-black tracking-tight text-[var(--text)]">
      <span className="mr-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] align-middle text-sm font-black text-white">
        {chapter}
      </span>
      {title}
      <span className="mt-3 block h-1 w-16 rounded-full bg-[var(--primary)]" />
    </h2>
  );
}

export function LessonLead({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-8 max-w-[62ch] text-base leading-relaxed text-[var(--muted)]">
      {children}
    </p>
  );
}

export function SectionCard({
  title,
  icon,
  iconBg,
  children,
}: {
  title: string;
  icon: string;
  iconBg: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card card-hover my-5 p-6">
      <h3 className="mb-5 flex items-center gap-3 text-lg font-bold text-[var(--text)]">
        <span
          className={cn(
            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base",
            iconBg
          )}
        >
          {icon}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

export function BoxModelDemo() {
  return (
    <div className="card my-5 p-6">
      <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-[var(--text)]">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-base">
          📦
        </span>
        The Four Layers
      </h3>
      <div className="grid place-items-center p-4">
        <div className="w-full max-w-md rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-5 text-center transition-all duration-300 hover:scale-[1.01] dark:bg-amber-900/20">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
            MARGIN (space outside)
          </span>
          <div className="mt-4 rounded-xl border-2 border-red-300 bg-red-50 p-4 transition-all duration-300 hover:scale-[1.01] dark:bg-red-900/20">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-300">
              BORDER (the visible edge)
            </span>
            <div className="mt-4 rounded-xl border-2 border-dashed border-green-400 bg-green-50 p-4 transition-all duration-300 hover:scale-[1.01] dark:bg-green-900/20">
              <span className="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-300">
                PADDING (space inside)
              </span>
              <div className="mt-4 rounded-xl bg-blue-100 p-5 font-bold text-blue-800 shadow-inner dark:bg-blue-800/40 dark:text-blue-200">
                CONTENT (text / images)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

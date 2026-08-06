"use client";

import { useState } from "react";
import { ChevronDown, CheckSquare, Wrench, Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/CodeBlock";

const difficulties = {
  Simple: "bg-[var(--success-soft)] text-[var(--success)]",
  Easy: "bg-[var(--info-soft)] text-[var(--info)]",
  Intermediate: "bg-[var(--warn-soft)] text-[var(--warn)]",
  Hard: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400",
  Advanced: "bg-[var(--danger-soft)] text-[var(--danger)]",
} as const;

export function GuidedProject({
  num,
  title,
  difficulty,
  kind,
  brief,
  requirements,
  skills,
  solution,
}: {
  num: number;
  title: string;
  difficulty: keyof typeof difficulties;
  kind: "guided" | "challenge";
  brief: string;
  requirements: string[];
  skills: string[];
  solution?: { html: string; css?: string };
}) {
  const [showSolution, setShowSolution] = useState(false);
  const isGuided = kind === "guided";

  return (
    <div className="card card-hover my-5 overflow-hidden rounded-2xl">
      <div className="border-b border-[var(--border)] bg-[var(--surface2)] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[var(--primary)] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
            Project {num}
          </span>
          <span
            className={cn(
              "rounded-lg px-2 py-0.5 text-[10px] font-black uppercase tracking-wider",
              difficulties[difficulty]
            )}
          >
            {difficulty}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-black uppercase tracking-wider",
              isGuided
                ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                : "bg-[var(--surface3)] text-[var(--muted2)]"
            )}
          >
            {isGuided ? <Wrench size={11} /> : <Gamepad2 size={11} />}
            {isGuided ? "Guided Build" : "Challenge Task"}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-extrabold text-[var(--text)]">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
          {brief}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[var(--muted2)]">
          <CheckSquare size={13} className="text-[var(--primary)]" />
          What to Build
        </div>
        <ul className="mb-4 space-y-1.5 pl-1">
          {requirements.map((r, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm text-[var(--text)]/90"
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[var(--surface3)] text-[9px] font-bold text-[var(--muted2)]">
                {i + 1}
              </span>
              <span className="leading-relaxed">{r}</span>
            </li>
          ))}
        </ul>

        {isGuided && solution ? (
          <>
            <button
              type="button"
              onClick={() => setShowSolution((v) => !v)}
              aria-expanded={showSolution}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--primary-soft)] px-4 py-2 text-xs font-bold text-[var(--primary)] transition-all duration-200 hover:bg-[var(--primary)] hover:text-white"
            >
              <ChevronDown
                size={14}
                className={cn(
                  "transition-transform duration-200",
                  showSolution ? "rotate-180" : ""
                )}
              />
              {showSolution ? "Hide Solution" : "View Solution"}
            </button>
            {showSolution && (
              <div className="mt-4">
                <CodeBlock
                  html={solution.html}
                  css={solution.css}
                  title={`${title} — Solution`}
                  index={num}
                />
              </div>
            )}
          </>
        ) : (
          <div className="flex items-start gap-2.5 rounded-xl border border-[var(--warn)]/20 bg-[var(--warn-soft)] p-4 text-sm">
            <Gamepad2 size={15} className="mt-0.5 shrink-0 text-[var(--warn)]" />
            <p className="text-[var(--text)]">
              <span className="font-bold text-[var(--warn)]">No solution provided.</span>{" "}
              Build this yourself in the{" "}
              <a
                href="#playground"
                className="font-bold text-[var(--primary)] no-underline hover:text-[var(--primary-hover)]"
              >
                Playground
              </a>{" "}
              above, then compare with a classmate.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

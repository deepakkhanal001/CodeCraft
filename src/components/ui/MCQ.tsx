"use client";

import { useState } from "react";
import {
  ChevronDown,
  CheckCircle2,
  HelpCircle,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function MCQ({
  question,
  options,
  answer,
}: {
  question: string;
  options: string[];
  answer: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [show, setShow] = useState(false);

  const answerText = answer.replace(/^[a-e][)]\s*/i, "");
  const answerIndex = options.indexOf(answerText);
  const answered = selected !== null;
  const isCorrect = answered && selected === answerIndex;

  const optionClass = (i: number) => {
    if (!answered) {
      return "border-[var(--border)] bg-[var(--surface2)] text-[var(--muted)] hover:border-[var(--primary)]/40 hover:bg-[var(--primary-soft)] hover:text-[var(--text)] cursor-pointer";
    }
    if (i === answerIndex) {
      return "border-[var(--success)] bg-[var(--success-soft)] text-[var(--text)] cursor-default";
    }
    if (i === selected) {
      return "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--text)] cursor-default";
    }
    return "border-[var(--border)] bg-[var(--surface2)] text-[var(--muted)] cursor-default opacity-60";
  };

  const badgeClass = (i: number) => {
    if (!answered) {
      return "border-2 border-[var(--border-strong)] text-[var(--muted2)]";
    }
    if (i === answerIndex) {
      return "border-2 border-[var(--success)] bg-[var(--success)] text-white";
    }
    if (i === selected) {
      return "border-2 border-[var(--danger)] bg-[var(--danger)] text-white";
    }
    return "border-2 border-[var(--border-strong)] text-[var(--muted2)]";
  };

  return (
    <div className="card card-hover my-4 p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--info-soft)]">
          <HelpCircle size={15} className="text-[var(--info)]" />
        </span>
        <p className="pt-0.5 font-bold leading-snug text-[var(--text)]">
          {question}
        </p>
      </div>

      <div className="mt-4 ml-11 space-y-2">
        {options.map((opt, i) => (
          <button
            key={i}
            type="button"
            disabled={answered}
            onClick={() => setSelected(i)}
            aria-pressed={selected === i}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-sm transition-all duration-200 disabled:opacity-100 disabled:cursor-default",
              optionClass(i)
            )}
          >
            <span
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors duration-200",
                badgeClass(i)
              )}
            >
              {answered && i === answerIndex ? (
                <CheckCircle2 size={13} />
              ) : answered && i === selected ? (
                <XCircle size={13} />
              ) : (
                String.fromCharCode(65 + i)
              )}
            </span>
            <span className="font-mono text-[13px]">{opt}</span>
          </button>
        ))}
      </div>

      {answered && (
        <div
          className={cn(
            "mt-4 ml-11 flex items-start gap-2.5 rounded-xl border p-4 text-sm",
            isCorrect
              ? "border-[var(--success)]/20 bg-[var(--success-soft)]"
              : "border-[var(--danger)]/20 bg-[var(--danger-soft)]"
          )}
          role="status"
        >
          {isCorrect ? (
            <CheckCircle2
              size={16}
              className="mt-0.5 shrink-0 text-[var(--success)]"
            />
          ) : (
            <XCircle size={16} className="mt-0.5 shrink-0 text-[var(--danger)]" />
          )}
          <div>
            <span
              className={cn(
                "font-bold",
                isCorrect ? "text-[var(--success)]" : "text-[var(--danger)]"
              )}
            >
              {isCorrect ? "Correct!" : "Not quite."}
            </span>{" "}
            <span className="text-[var(--text)]">{answerText}</span>
          </div>
        </div>
      )}

      <div className="mt-4 ml-11">
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-expanded={show}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--success-soft)] px-4 py-2 text-xs font-bold text-[var(--success)] transition-all duration-200 hover:bg-[var(--success)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--success)]"
        >
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${show ? "rotate-180" : ""}`}
          />
          {show ? "Hide Answer" : "Show Answer"}
        </button>

        {show && (
          <div
            className="mt-3 flex items-start gap-2.5 rounded-xl border border-[var(--success)]/20 bg-[var(--success-soft)] p-4 text-sm"
            role="status"
          >
            <CheckCircle2
              size={16}
              className="mt-0.5 shrink-0 text-[var(--success)]"
            />
            <div>
              <span className="font-bold text-[var(--success)]">
                Answer:{" "}
              </span>
              <span className="text-[var(--text)]">{answerText}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

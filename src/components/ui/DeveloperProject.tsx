import { FolderKanban, CheckCircle2 } from "lucide-react";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { cn } from "@/lib/utils";

type Difficulty = "Beginner" | "Intermediate" | "Advanced";

const difficultyClass: Record<Difficulty, string> = {
  Beginner:
    "border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)]",
  Intermediate:
    "border-[var(--info)]/30 bg-[var(--info-soft)] text-[var(--info)]",
  Advanced:
    "border-[var(--warn)]/30 bg-[var(--warn-soft)] text-[var(--warn)]",
};

export function DeveloperProject({
  num,
  title,
  description,
  skills,
  html,
  css,
  difficulty,
  learn,
}: {
  num: number;
  title: string;
  description: string;
  skills: string[];
  html: string;
  css?: string;
  difficulty?: Difficulty;
  learn?: string[];
}) {
  return (
    <div className="card card-hover my-6 overflow-hidden rounded-2xl">
      <div className="border-b border-[var(--border)] bg-[var(--surface2)] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
            <FolderKanban size={11} />
            Showcase Project
          </span>
          <span className="rounded-lg bg-[var(--surface)] px-2 py-1 text-[10px] font-black uppercase tracking-wider text-[var(--muted2)]">
            Project {num}
          </span>
          {difficulty && (
            <span
              className={cn(
                "rounded-lg border px-2 py-1 text-[10px] font-black uppercase tracking-wider",
                difficultyClass[difficulty]
              )}
            >
              {difficulty}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-extrabold text-[var(--text)]">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
          {description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>

        {learn && learn.length > 0 && (
          <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--muted2)]">
              What you&rsquo;ll practice
            </span>
            <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
              {learn.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13px] text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    size={14}
                    className="mt-0.5 shrink-0 text-[var(--success)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="p-5">
        <CodeBlock
          html={html}
          css={css}
          title={title}
          index={num}
          previewHeight="h-[460px]"
        />
      </div>
    </div>
  );
}

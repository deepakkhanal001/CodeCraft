import { FolderKanban } from "lucide-react";
import { CodeBlock } from "@/components/ui/CodeBlock";

export function DeveloperProject({
  num,
  title,
  description,
  skills,
  html,
  css,
}: {
  num: number;
  title: string;
  description: string;
  skills: string[];
  html: string;
  css?: string;
}) {
  return (
    <div className="card card-hover my-6 overflow-hidden rounded-2xl">
      <div className="border-b border-[var(--border)] bg-[var(--surface2)] p-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
            <FolderKanban size={11} />
            Showcase Project
          </span>
          <span className="rounded-lg bg-[var(--surface)] px-2 py-1 text-[10px] font-black uppercase tracking-wider text-[var(--muted2)]">
            Project {num}
          </span>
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

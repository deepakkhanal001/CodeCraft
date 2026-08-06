"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  moduleIconMap,
  type Module,
} from "@/data/modules";
import type { LucideIcon } from "lucide-react";

export function ModuleNav({
  modules,
  onNavigate,
  basePath = "/module",
  courseTitle = "CSS",
  iconMap = moduleIconMap,
}: {
  modules: Module[];
  onNavigate?: () => void;
  basePath?: string;
  courseTitle?: string;
  iconMap?: Record<string, LucideIcon>;
}) {
  const pathname = usePathname();
  const totalLessons = modules.reduce((n, m) => n + m.lessons.length, 0);

  return (
    <nav className="p-4 pb-8">
      <div className="mb-3 px-3">
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--muted2)]">
          Course Content
        </span>
      </div>

      {modules.map((mod) => {
        const isActive = pathname === `${basePath}/${mod.slug}`;
        const Icon = iconMap[mod.slug];
        return (
          <div key={mod.slug} className="mb-1">
            <Link
              href={`${basePath}/${mod.slug}`}
              onClick={onNavigate}
              className={cn(
                "relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 no-underline",
                isActive
                  ? "bg-[var(--primary-soft)] text-[var(--primary)] shadow-sm"
                  : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
              )}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-[var(--primary)]"
                  aria-hidden="true"
                />
              )}
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-[var(--primary)] text-white"
                    : "bg-[var(--surface3)] text-[var(--muted2)]"
                )}
              >
                {Icon && <Icon size={14} />}
              </span>
              <span className="flex-1 truncate">{mod.title}</span>
              <span className="text-[10px] font-bold text-[var(--muted2)]">
                {mod.lessons.length}
              </span>
              <ChevronDown
                size={14}
                className={cn(
                  "text-[var(--muted2)] transition-transform duration-200",
                  isActive ? "rotate-180" : "-rotate-90"
                )}
                aria-hidden="true"
              />
            </Link>

            {isActive && (
              <div className="ml-[18px] mt-1 border-l border-[var(--border)] pl-3 animate-fade-in">
                {mod.lessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`${basePath}/${mod.slug}#${lesson.id}`}
                    onClick={onNavigate}
                    className="group flex items-center gap-2.5 rounded-lg py-1.5 pl-1 pr-2 text-[13px] font-medium text-[var(--muted)] transition-all duration-200 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] no-underline"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--surface3)] text-[9px] font-bold text-[var(--muted2)] transition-colors duration-200 group-hover:bg-[var(--primary-soft)]">
                      {lesson.num}
                    </span>
                    <span className="truncate">{lesson.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="h-1 w-full bg-[var(--primary)]" />
        <div className="flex items-start gap-3 p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
            <Rocket size={16} />
          </span>
          <div>
            <div className="mb-1 text-xs font-bold text-[var(--text)]">
              Stay on track
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--muted)]">
              Complete all {totalLessons} lessons to master {courseTitle}, from
              basics to advanced.
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
}

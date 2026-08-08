import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Sidebar } from "@/components/Sidebar";
import { ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import type { Module } from "@/data/modules";
import type { LucideIcon } from "lucide-react";

export function ModulePageShell({
  slug,
  modules,
  iconMap,
  contentMap,
  basePath,
}: {
  slug: string;
  modules: Module[];
  iconMap: Record<string, LucideIcon>;
  contentMap: Record<string, React.FC>;
  basePath: string;
}) {
  const mod = modules.find((m) => m.slug === slug);
  if (!mod) notFound();

  const Content = contentMap[slug];
  if (!Content) notFound();

  const currentIdx = modules.findIndex((m) => m.slug === slug);
  const prevModule = currentIdx > 0 ? modules[currentIdx - 1] : null;
  const nextModule =
    currentIdx < modules.length - 1 ? modules[currentIdx + 1] : null;
  const Icon = iconMap[mod.slug];

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar modules={modules} basePath={basePath} />
      <main id="main-content" className="pt-16 lg:pl-[280px]">
        {/* Breadcrumb */}
        <nav
          className="mx-auto flex max-w-[var(--content-narrow)] flex-wrap items-center gap-2 px-6 pt-6 text-xs font-semibold"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="text-[var(--muted2)] transition-colors duration-200 hover:text-[var(--primary)] no-underline"
          >
            Home
          </Link>
          <ChevronRight size={12} className="text-[var(--muted2)]" />
          <span className="text-[var(--primary)]">{mod.title}</span>
        </nav>

        {/* Module Header */}
        <div className="mx-auto max-w-[var(--content-narrow)] px-6 pb-8 pt-8">
          <div className="mb-4 h-px bg-[var(--border)]" />

          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--primary)]">
            {Icon && <Icon size={14} />}
            Module {mod.num} &middot; {mod.title}
          </p>

          <h1 className="mb-3 text-balance text-3xl font-black tracking-tight text-[var(--text)] sm:text-4xl">
            {mod.title}
          </h1>

          <p className="mb-6 max-w-[55ch] text-base leading-relaxed text-[var(--muted)]">
            {mod.description}
          </p>

          <nav
            aria-label="Lessons in this module"
            className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="border-b border-[var(--border)] bg-[var(--surface2)] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--muted2)]">
              Lessons in this module
            </div>
            <ul className="divide-y divide-[var(--border)]">
              {mod.lessons.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-[var(--text)] no-underline transition-colors duration-150 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[var(--surface2)] text-[10px] font-bold text-[var(--muted2)]">
                      {l.num}
                    </span>
                    {l.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Lesson Content */}
        <div className="mx-auto max-w-[var(--content-narrow)] px-6">
          <Content />
        </div>

        {/* Module Navigation */}
        <div className="mx-auto max-w-[var(--content-narrow)] px-6 py-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
            {prevModule ? (
              <Link
                href={`${basePath}/${prevModule.slug}`}
                className="group inline-flex flex-1 basis-0 items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary)]/30 hover:shadow-md no-underline"
              >
                <ArrowLeft
                  size={16}
                  className="shrink-0 text-[var(--muted2)] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-[var(--primary)]"
                />
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--muted2)]">
                    Previous Module
                  </span>
                  <span className="block truncate text-sm font-bold text-[var(--text)]">
                    {prevModule.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="hidden flex-1 basis-0 sm:block" />
            )}

            {nextModule ? (
              <Link
                href={`${basePath}/${nextModule.slug}`}
                className="group inline-flex flex-1 basis-0 items-center justify-end gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-right shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary)]/30 hover:shadow-md no-underline sm:justify-start sm:text-left"
              >
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--muted2)]">
                    Next Module
                  </span>
                  <span className="block truncate text-sm font-bold text-[var(--text)]">
                    {nextModule.title}
                  </span>
                </div>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-[var(--muted2)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
                />
              </Link>
            ) : (
              <div className="hidden flex-1 basis-0 sm:block" />
            )}
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}

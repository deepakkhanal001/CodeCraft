import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Sidebar } from "@/components/Sidebar";
import { HeroVisual } from "@/components/HeroVisual";
import { modules, moduleIconMap } from "@/data/modules";
import { htmlModules, htmlIconMap } from "@/data/html-modules";
import {
  ArrowRight,
  Play,
  BookOpen,
  MonitorPlay,
  FolderKanban,
  ListChecks,
} from "lucide-react";

const stats = [
  { value: "60", label: "Lessons", Icon: BookOpen },
  { value: "100+", label: "Live Examples", Icon: MonitorPlay },
  { value: "14", label: "Mini Projects", Icon: FolderKanban },
  { value: "230+", label: "Practice Tasks", Icon: ListChecks },
];

function ModuleCard({
  slug,
  num,
  title,
  description,
  lessons,
  href,
  icon,
}: {
  slug: string;
  num: number;
  title: string;
  description: string;
  lessons: { id: string; chapter: string; title: string }[];
  href: string;
  icon?: React.ComponentType<{ size?: number | string; className?: string }>;
}) {
  const Icon = icon;
  return (
    <Link
      key={slug}
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[var(--primary)]/30 hover:shadow-lg no-underline"
    >
      <div className="mb-4 flex items-center gap-3.5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] transition-colors duration-200 group-hover:bg-[var(--primary)]/10">
          {Icon && <Icon size={20} />}
        </span>
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--primary)]">
            Module {num}
          </span>
          <span className="block text-base font-bold text-[var(--text)]">
            {title}
          </span>
        </div>
      </div>

      <p className="mb-4 flex-1 text-[13px] leading-relaxed text-[var(--text)]/70">
        {description}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {lessons.map((l) => (
          <span
            key={l.id}
            className="rounded-lg bg-[var(--surface2)] px-2.5 py-1 text-[11px] font-semibold text-[var(--muted2)] transition-colors duration-200 group-hover:bg-[var(--primary-soft)] group-hover:text-[var(--primary)]"
          >
            {l.chapter}. {l.title}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar modules={modules} />
      <main id="main-content" className="pt-16 lg:pl-[280px]">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto grid max-w-[var(--content-narrow)] animate-fade-in items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div className="text-center lg:text-left">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[var(--primary)]">
                HTML + CSS &middot; Level 0 to Intermediate &middot; 100% Free
              </span>

              <h1 className="mb-5 text-balance text-4xl font-black tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.25rem]">
                Master{" "}
                <span className="text-[var(--primary)]">
                  HTML &amp; CSS
                </span>{" "}
                from first tag to real pages
              </h1>

              <p className="mx-auto mb-10 max-w-[55ch] text-balance text-lg leading-relaxed text-[var(--text)]/75 lg:mx-0">
                Two complete, interactive courses — HTML and CSS — designed for
                students. Every concept is explained, demonstrated live, and
                tested with real exercises.
              </p>

              <div className="mb-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {stats.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface2)] px-4 py-2.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--surface)] text-[var(--muted)]">
                    <Icon size={14} />
                  </span>
                  <span className="text-sm font-bold text-[var(--text)]">
                    {value}
                  </span>
                  <span className="text-[13px] text-[var(--muted)]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/module/getting-started"
                className="btn btn-primary btn-lg"
              >
                Start Learning CSS
                <ArrowRight size={16} />
              </Link>
              <Link href="/html/html-basics" className="btn btn-outline btn-lg">
                Start with HTML
              </Link>
              <Link
                href="/module/projects#playground"
                className="btn btn-outline btn-lg"
              >
                <Play size={14} />
                Playground
              </Link>
            </div>
          </div>

            {/* Hero visual */}
            <div className="hidden lg:block">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* HTML Module Cards */}
        <section className="border-t border-[var(--border)] bg-[var(--surface2)]/50">
          <div className="mx-auto max-w-[var(--content-narrow)] px-6 py-16 sm:py-20">
            <div className="mb-10 text-center sm:text-left">
              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.12em] text-[var(--primary)]">
                Start Here
              </span>
              <h2 className="mb-2 text-2xl font-black tracking-tight text-[var(--text)] sm:text-3xl">
                HTML Course Modules
              </h2>
              <p className="text-[var(--muted)]">
                8 modules, 27 lessons &mdash; the structure of every webpage,
                from tags to tables to forms.
              </p>
            </div>

            <div className="grid items-stretch gap-5 sm:grid-cols-2">
              {htmlModules.map((mod) => (
                <ModuleCard
                  key={mod.slug}
                  slug={mod.slug}
                  num={mod.num}
                  title={mod.title}
                  description={mod.description}
                  lessons={mod.lessons}
                  href={`/html/${mod.slug}`}
                  icon={htmlIconMap[mod.slug]}
                />
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <Link href="/html/html-basics" className="btn btn-primary btn-lg">
                Start the HTML Course
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* CSS Module Cards */}
        <section className="mx-auto max-w-[var(--content-narrow)] px-6 py-16 sm:py-20">
          <div className="mb-10 text-center sm:text-left">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.12em] text-[var(--primary)]">
              Curriculum
            </span>
            <h2 className="mb-2 text-2xl font-black tracking-tight text-[var(--text)] sm:text-3xl">
              CSS Course Modules
            </h2>
            <p className="text-[var(--muted)]">
                8 modules, 33 lessons &mdash; from CSS basics to advanced
              techniques.
            </p>
          </div>

          <div className="grid items-stretch gap-5 sm:grid-cols-2">
            {modules.map((mod) => (
              <ModuleCard
                key={mod.slug}
                slug={mod.slug}
                num={mod.num}
                title={mod.title}
                description={mod.description}
                lessons={mod.lessons}
                href={`/module/${mod.slug}`}
                icon={moduleIconMap[mod.slug]}
              />
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}

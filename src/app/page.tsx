import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Sidebar } from "@/components/Sidebar";
import { HeroVisual } from "@/components/HeroVisual";
import { modules, moduleIconMap } from "@/data/modules";
import { htmlModules, htmlIconMap } from "@/data/html-modules";
import { ArrowRight, Play } from "lucide-react";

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
      className="group flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 no-underline transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-md"
    >
      <div className="mb-4 flex items-center gap-3.5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
          {Icon && <Icon size={18} />}
        </span>
        <div>
          <span className="block text-[11px] font-semibold text-[var(--muted2)]">
            Module {num} &middot; {lessons.length} lessons
          </span>
          <span className="block text-base font-bold text-[var(--text)]">
            {title}
          </span>
        </div>
      </div>

      <p className="flex-1 text-[13px] leading-relaxed text-[var(--muted)]">
        {description}
      </p>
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
          <div className="mx-auto grid max-w-[var(--content-narrow)] animate-fade-in items-center gap-12 px-6 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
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
                Two free courses for absolute beginners. Every topic gets a
                short explanation, a live example you can run, and a practice
                task.
              </p>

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
          <div className="mx-auto max-w-[var(--content-narrow)] px-6 py-12 sm:py-16">
            <div className="mb-8 text-center sm:text-left">
              <h2 className="mb-3 text-2xl font-black tracking-tight text-[var(--text)] sm:text-3xl">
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

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href="/html/html-basics" className="btn btn-primary btn-lg">
                Start the HTML Course
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* CSS Module Cards */}
        <section className="mx-auto max-w-[var(--content-narrow)] px-6 py-12 sm:py-16">
          <div className="mb-8 text-center sm:text-left">
            <h2 className="mb-3 text-2xl font-black tracking-tight text-[var(--text)] sm:text-3xl">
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

import Link from "next/link";
import { Heart, Code2 } from "lucide-react";

const linkClass =
  "inline-flex items-center gap-1 text-[13px] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--primary)] no-underline";

export function Footer() {
  return (
    <footer className="relative mt-12">
      <div className="h-px bg-[var(--border)]" />

      <div className="bg-[var(--surface)] px-6 py-12">
        <div className="mx-auto max-w-[var(--content-max)]">
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--btn-primary)] text-[11px] font-black text-white shadow-sm">
                  CC
                </span>
                <span className="text-sm font-bold text-[var(--text)]">
                  CodeCraft
                </span>
              </div>
              <p className="max-w-xs text-[13px] leading-relaxed text-[var(--muted)]">
                A free, interactive HTML &amp; CSS course for beginners. Read
                the lessons, run the examples, and build the projects.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
                CSS Modules
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/module/getting-started" className={linkClass}>
                    Getting Started
                  </Link>
                </li>
                <li>
                  <Link href="/module/selectors" className={linkClass}>
                    Selectors &amp; Values
                  </Link>
                </li>
                <li>
                  <Link href="/module/styling" className={linkClass}>
                    Styling
                  </Link>
                </li>
                <li>
                  <Link href="/module/layout" className={linkClass}>
                    Layout
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
                More CSS
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/module/components" className={linkClass}>
                    Components
                  </Link>
                </li>
                <li>
                  <Link href="/module/effects" className={linkClass}>
                    Effects
                  </Link>
                </li>
                <li>
                  <Link href="/module/modern-css" className={linkClass}>
                    Modern CSS
                  </Link>
                </li>
                <li>
                  <Link href="/module/projects" className={linkClass}>
                    Projects &amp; Practice
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
                HTML Course
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/html/html-basics" className={linkClass}>
                    HTML Basics
                  </Link>
                </li>
                <li>
                  <Link href="/html/text-content" className={linkClass}>
                    Text &amp; Content
                  </Link>
                </li>
                <li>
                  <Link href="/html/links-media" className={linkClass}>
                    Links &amp; Media
                  </Link>
                </li>
                <li>
                  <Link href="/html/forms" className={linkClass}>
                    Forms
                  </Link>
                </li>
                <li>
                  <Link href="/html/html-projects" className={linkClass}>
                    HTML Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
                Resources
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/module/projects#playground" className={linkClass}>
                    Playground
                  </Link>
                </li>
                <li>
                  <Link href="/module/projects#interview-qa" className={linkClass}>
                    Interview Q&amp;A
                  </Link>
                </li>
                <li>
                  <Link href="/module/projects#cheat-sheets" className={linkClass}>
                    Cheat Sheets
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row">
            <p className="flex items-center gap-1.5 text-xs text-[var(--muted2)]">
              Built with
              <Code2 size={12} className="text-[var(--primary)]" />
              Next.js
              <span className="mx-1 text-[var(--border)]">&middot;</span>
              <span className="font-bold text-[var(--text)]">
                Deepak Khanal
              </span>
              &middot; Birtamode, Jhapa, Nepal
            </p>
            <p className="flex items-center gap-1.5 text-xs text-[var(--muted2)]">
              Made with <Heart size={11} className="text-[var(--danger)]" /> for
              students, by a student.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

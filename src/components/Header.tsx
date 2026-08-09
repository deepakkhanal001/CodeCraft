"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { ModuleNav } from "./ModuleNav";
import { modules, moduleIconMap, type Module } from "@/data/modules";
import { htmlModules, htmlIconMap } from "@/data/html-modules";
import { cn } from "@/lib/utils";
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Code2,
  BookOpen,
  FileText,
} from "lucide-react";

type SearchResult = {
  type: "module" | "lesson";
  title: string;
  subtitle: string;
  href: string;
};

export function Header() {
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const isHtml = pathname.startsWith("/html");

  const activeModules = isHtml ? htmlModules : modules;
  const activeIconMap = isHtml ? htmlIconMap : moduleIconMap;
  const activeBasePath = isHtml ? "/html" : "/module";

  const results = useMemo<SearchResult[]>(() => {
    const q = searchVal.trim().toLowerCase();
    if (!q) return [];
    const list: SearchResult[] = [];

    const collect = (mods: Module[], base: string, label: string) => {
      for (const mod of mods) {
        if (mod.title.toLowerCase().includes(q)) {
          list.push({
            type: "module",
            title: mod.title,
            subtitle: `Module ${mod.num} · ${label}`,
            href: `${base}/${mod.slug}`,
          });
        }
        for (const lesson of mod.lessons) {
          if (lesson.title.toLowerCase().includes(q)) {
            list.push({
              type: "lesson",
              title: `${lesson.num}. ${lesson.title}`,
              subtitle: `${mod.title} · ${label}`,
              href: `${base}/${mod.slug}#${lesson.id}`,
            });
          }
        }
      }
    };

    collect(modules, "/module", "CSS");
    collect(htmlModules, "/html", "HTML");
    return list.slice(0, 8);
  }, [searchVal]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable;

      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") {
        if (menuOpen) setMenuOpen(false);
        if (searchFocused) inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, searchFocused]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]"
        role="banner"
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn-icon lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 rounded-lg no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--btn-primary)] text-xs font-black text-white shadow-sm transition-colors duration-200 group-hover:bg-[var(--btn-primary-hover)]">
              CC
            </span>
            <span className="hidden sm:block">
              <span className="block text-sm font-bold leading-tight text-[var(--text)]">
                CodeCraft
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--muted2)]">
                HTML &middot; CSS
              </span>
            </span>
          </Link>

          <nav
            className="hidden shrink-0 items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface2)] p-1 lg:flex"
            aria-label="Choose course"
          >
            <Link
              href="/html/html-basics"
              aria-current={isHtml ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-bold no-underline transition-colors duration-200",
                isHtml
                  ? "bg-[var(--btn-primary)] text-white shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              )}
            >
              HTML
            </Link>
            <Link
              href="/module/getting-started"
              aria-current={!isHtml ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-bold no-underline transition-colors duration-200",
                !isHtml
                  ? "bg-[var(--btn-primary)] text-white shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              )}
            >
              CSS
            </Link>
          </nav>

          <div className="relative ml-auto hidden max-w-[320px] flex-1 lg:block" role="search">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted2)] transition-colors duration-200"
              style={searchFocused ? { color: "var(--primary)" } : undefined}
            />
            <input
              ref={inputRef}
              type="search"
              placeholder="Search CSS & HTML topics..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              aria-label="Search course topics"
              aria-controls="search-results"
              autoComplete="off"
              className="input h-10 w-full pl-10 pr-10 placeholder:text-[var(--muted2)]"
            />
            <kbd
              className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--muted2)] md:inline-block"
              aria-hidden="true"
            >
              /
            </kbd>

            {searchFocused && results.length > 0 && (
              <div
                id="search-results"
                className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl animate-fade-in"
                role="listbox"
                aria-label="Search results"
              >
                <ul className="max-h-[320px] overflow-y-auto py-1.5 scrollbar-thin">
                  {results.map((r) => (
                    <li key={r.href}>
                      <Link
                        href={r.href}
                        role="option"
                        aria-selected="false"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setSearchVal("");
                          inputRef.current?.blur();
                        }}
                        className="flex items-center gap-3 px-3.5 py-2.5 transition-colors duration-150 hover:bg-[var(--primary-soft)] focus-visible:bg-[var(--primary-soft)] focus-visible:outline-none no-underline"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface2)] text-[var(--primary)]">
                          {r.type === "module" ? (
                            <BookOpen size={14} />
                          ) : (
                            <FileText size={14} />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-semibold text-[var(--text)]">
                            {r.title}
                          </span>
                          <span className="block truncate text-[11px] text-[var(--muted2)]">
                            {r.subtitle}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {searchFocused && searchVal.trim() && results.length === 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[13px] text-[var(--muted)] shadow-xl animate-fade-in">
                No results for &quot;{searchVal.trim()}&quot;
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggle}
            className="btn-icon shrink-0"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun size={16} className="text-[var(--accent)]" />
            ) : (
              <Moon size={16} />
            )}
          </button>

          <Link
            href={
              isHtml
                ? "/html/html-projects#playground"
                : "/module/projects#playground"
            }
            className="btn btn-primary btn-md shrink-0"
          >
            <Code2 size={14} />
            <span className="hidden sm:inline">Playground</span>
          </Link>
        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-40 bg-black/40 transition-opacity duration-300 lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-menu"
            className="fixed top-16 bottom-0 left-0 z-50 w-[280px] overflow-y-auto border-r border-[var(--border)] bg-[var(--sidebar-bg)] animate-slide-in-left scrollbar-thin lg:hidden"
            role="navigation"
            aria-label="Course modules"
          >
            <div className="flex items-center gap-1 border-b border-[var(--border)] p-3">
              <Link
                href="/html/html-basics"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex-1 rounded-lg px-3 py-2 text-center text-xs font-bold no-underline transition-colors duration-200",
                  isHtml
                    ? "bg-[var(--btn-primary)] text-white shadow-sm"
                    : "bg-[var(--surface)] text-[var(--muted)]"
                )}
              >
                HTML
              </Link>
              <Link
                href="/module/getting-started"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex-1 rounded-lg px-3 py-2 text-center text-xs font-bold no-underline transition-colors duration-200",
                  !isHtml
                    ? "bg-[var(--btn-primary)] text-white shadow-sm"
                    : "bg-[var(--surface)] text-[var(--muted)]"
                )}
              >
                CSS
              </Link>
            </div>
            <ModuleNav
              modules={activeModules}
              basePath={activeBasePath}
              iconMap={activeIconMap}
              onNavigate={() => setMenuOpen(false)}
            />
          </aside>
        </>
      )}
    </>
  );
}

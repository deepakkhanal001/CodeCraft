"use client";

import { ModuleNav } from "@/components/ModuleNav";
import { moduleIconMap, type Module } from "@/data/modules";
import { htmlIconMap } from "@/data/html-modules";

export function Sidebar({
  modules,
  basePath = "/module",
  courseTitle = "CSS",
}: {
  modules: Module[];
  basePath?: string;
  courseTitle?: string;
}) {
  const iconMap = basePath === "/html" ? htmlIconMap : moduleIconMap;

  return (
    <aside
      className="fixed top-16 bottom-0 left-0 z-30 hidden w-[280px] overflow-y-auto border-r border-[var(--border)] bg-[var(--sidebar-bg)] overscroll-contain scrollbar-thin lg:block"
      role="navigation"
      aria-label="Course modules"
    >
      <ModuleNav
        modules={modules}
        basePath={basePath}
        courseTitle={courseTitle}
        iconMap={iconMap}
      />
    </aside>
  );
}

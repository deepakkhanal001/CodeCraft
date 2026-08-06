import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  AlertTriangle,
  Zap,
  Accessibility,
  BookOpen,
} from "lucide-react";

const variants = {
  best: {
    bar: "bg-[var(--success)]",
    bg: "bg-[var(--surface)]",
    iconBg: "bg-[var(--success-soft)]",
    Icon: CheckCircle2,
    titleColor: "text-[var(--success)]",
    title: "Best Practices",
    ring: "hover:shadow-md",
  },
  mistake: {
    bar: "bg-[var(--danger)]",
    bg: "bg-[var(--surface)]",
    iconBg: "bg-[var(--danger-soft)]",
    Icon: AlertTriangle,
    titleColor: "text-[var(--danger)]",
    title: "Common Mistakes",
    ring: "hover:shadow-md",
  },
  performance: {
    bar: "bg-[var(--info)]",
    bg: "bg-[var(--surface)]",
    iconBg: "bg-[var(--info-soft)]",
    Icon: Zap,
    titleColor: "text-[var(--info)]",
    title: "Performance Tip",
    ring: "hover:shadow-md",
  },
  accessibility: {
    bar: "bg-[var(--warn)]",
    bg: "bg-[var(--surface)]",
    iconBg: "bg-[var(--warn-soft)]",
    Icon: Accessibility,
    titleColor: "text-[var(--warn)]",
    title: "Accessibility",
    ring: "hover:shadow-md",
  },
  summary: {
    bar: "bg-[var(--primary)]",
    bg: "bg-[var(--surface)]",
    iconBg: "bg-[var(--primary-soft)]",
    Icon: BookOpen,
    titleColor: "text-[var(--primary)]",
    title: "Summary",
    ring: "hover:shadow-md",
  },
};

export function TipCard({
  variant,
  children,
}: {
  variant: keyof typeof variants;
  children: React.ReactNode;
}) {
  const v = variants[variant];
  const IconComponent = v.Icon;

  return (
    <div
      className={cn(
        "my-5 overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm transition-all duration-300 hover:-translate-y-0.5",
        v.bg,
        v.ring
      )}
    >
      <div className={cn("h-1 w-full", v.bar)} />

      <div className="p-6">
        <h3
          className={cn(
            "mb-3 flex items-center gap-2.5 text-[15px] font-bold",
            v.titleColor
          )}
        >
          <span
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-lg",
              v.iconBg
            )}
          >
            <IconComponent size={15} />
          </span>
          {v.title}
        </h3>
        <div className="text-[13px] leading-relaxed text-[var(--muted)] [&_ul]:space-y-1.5 [&_p]:mb-0 [&_b]:text-[var(--text)] [&_strong]:text-[var(--text)]">
          {children}
        </div>
      </div>
    </div>
  );
}

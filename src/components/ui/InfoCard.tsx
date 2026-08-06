export function InfoCard({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card card-hover group flex h-full flex-col p-6">
      <h4 className="flex items-center gap-3 text-sm font-bold text-[var(--primary)]">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-base transition-transform duration-200 group-hover:scale-110">
          {icon}
        </span>
        <span className="text-[var(--text)]">{title}</span>
      </h4>
      <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[var(--muted)]">
        {children}
      </p>
    </div>
  );
}

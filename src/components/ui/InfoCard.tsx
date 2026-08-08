export function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card card-hover flex h-full flex-col p-6">
      <h4 className="text-sm font-bold text-[var(--text)]">{title}</h4>
      <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[var(--muted)]">
        {children}
      </p>
    </div>
  );
}

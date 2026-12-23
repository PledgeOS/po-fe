export type FinancialSummaryItem = {
  label: string;
  value: string;
  hint?: string;
};

export function FinancialSummary({ items }: { items: FinancialSummaryItem[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-[var(--radius-lg)] border border-border bg-surface p-4">
          <dt className="text-sm text-muted-foreground">{item.label}</dt>
          <dd className="mt-1 text-2xl font-semibold text-foreground">{item.value}</dd>
          {item.hint ? <p className="mt-1 text-xs text-muted-foreground">{item.hint}</p> : null}
        </div>
      ))}
    </dl>
  );
}

type SummaryItems = ReadonlyArray<readonly [label: string, value: string]>;

export function ProductSpecSummary({ items }: { items: SummaryItems }) {
  return (
    <dl aria-label="Key specifications"
      className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 min-[900px]:grid-cols-4">
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0 bg-[#F7F7F7] px-3 py-3 sm:px-4">
          <dt className="text-xs leading-snug text-neutral-600">{label}</dt>
          <dd className="mt-1 text-base leading-tight font-semibold tabular-nums sm:text-lg">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

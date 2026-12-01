export interface SpecificationGroup {
  title: string;
  id?: string;
  entries: ReadonlyArray<readonly [string, string]>;
}

export function SpecificationEntries({ entries }: Pick<SpecificationGroup, 'entries'>) {
  return (
    <dl className="divide-y divide-neutral-200 text-sm leading-relaxed">
      {entries.map(([label, value]) => (
        <div key={label} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-3">
          <dt className="font-medium text-[#111315]">{label}</dt>
          <dd className="text-neutral-700">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SpecificationGroups({ groups }: { groups: readonly SpecificationGroup[] }) {
  return (
    <div className="space-y-7">
      {groups.map(({ id, title, entries }) => (
        <section key={title} id={id} tabIndex={id ? -1 : undefined}
          className="scroll-mt-28 border-t border-neutral-200 pt-7 first:border-t-0 first:pt-0">
          <h3 className="mb-4 text-xl font-semibold tracking-tight">{title}</h3>
          <SpecificationEntries entries={entries} />
        </section>
      ))}
    </div>
  );
}

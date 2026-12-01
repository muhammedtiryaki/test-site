export interface SpecificationGroup {
  title: string;
  id?: string;
  entries: ReadonlyArray<readonly [string, string]>;
}

export function SpecificationGroups({ groups, compact }: { groups: readonly SpecificationGroup[]; compact?: boolean }) {
  return (
    <div className={compact ? 'grid items-start gap-4 lg:grid-cols-2' : 'space-y-7'}>
      {groups.map(({ id, title, entries }) => (
        <section key={title} id={id} tabIndex={id ? -1 : undefined}
          className={compact ? 'overflow-hidden rounded-xl border border-neutral-200' : 'scroll-mt-28 border-t border-neutral-200 pt-7 first:border-t-0 first:pt-0'}>
          <h3 className={compact ? 'border-b border-neutral-200 bg-[#F6F6F6] px-4 py-3 text-base font-semibold' : 'text-xl font-semibold tracking-tight'}>{title}</h3>
          <dl className={'divide-y divide-neutral-200 text-sm leading-relaxed' + (compact ? ' px-4' : ' mt-4')}>
            {entries.map(([label, value]) => (
              <div key={label} className={compact ? 'grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 py-2' : 'grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-3'}>
                <dt className="font-medium text-[#111315]">{label}</dt>
                <dd className="text-neutral-700">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

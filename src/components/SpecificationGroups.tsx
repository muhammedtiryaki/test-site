export interface SpecificationGroup {
  title: string;
  id?: string;
  entries: ReadonlyArray<readonly [string, string]>;
}

export function SpecificationGroups({ groups }: { groups: readonly SpecificationGroup[] }) {
  return (
    <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
      {groups.map(({ id, title, entries }) => (
        <section key={title} id={id} tabIndex={id ? -1 : undefined} className="scroll-mt-28 border-t border-neutral-200 pt-4">
          <h3 className="text-base font-semibold">{title}</h3>
          <dl className="mt-2 space-y-2.5 text-sm leading-relaxed">
            {entries.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
                <dt className="font-medium">{label}</dt>
                <dd className="text-neutral-600">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

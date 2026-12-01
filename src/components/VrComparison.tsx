import { VR_MODELS, type ProductItem } from '../data/dynadaqData';

const currency = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const number = new Intl.NumberFormat('en-IE');
const columns = ['Capacitive', 'Piezoelectric', 'Battery', 'Storage', 'IMU', 'Sale price'];
const cell = 'border-l border-neutral-200 px-3 py-2.5 sm:px-4';

export function VrComparison({ onSelectProduct }: { onSelectProduct: (product: ProductItem) => void }) {
  return (
    <section aria-label="VR models" className="@container">
      <p className="mb-4 text-sm text-neutral-600">
        {VR_MODELS.length} configurations. Serial numbers shown with the example production suffix <span className="font-medium">0001</span>.
      </p>
      <p className="mb-2 text-xs text-neutral-600 @min-[52rem]:hidden">Scroll sideways to see all model details.</p>
      <div role="region" aria-label="VR model comparison" tabIndex={0}
        className="overflow-x-auto rounded-2xl border border-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-600">
        <table className="w-full min-w-[52rem] border-separate border-spacing-0 text-left text-sm tabular-nums">
          <thead className="bg-[#F3F3F3]">
            <tr className="bg-inherit">
              <th scope="col" className="w-12 px-3 py-3">No.</th>
              <th scope="col" className={cell + ' sticky left-0 z-10 w-48 border-r bg-inherit'}>Device serial number</th>
              {columns.map((column) => <th key={column} scope="col" className={cell}>{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {VR_MODELS.map((model, index) => (
              <tr key={model.id} className="bg-white odd:bg-[#F7F7F7]">
                <td className="border-t border-neutral-200 px-3 py-2.5 text-neutral-600">{index + 1}</td>
                <th scope="row" className={cell + ' sticky left-0 z-10 whitespace-nowrap border-r border-t bg-inherit font-semibold'}>
                  <button type="button" onClick={() => onSelectProduct(model)} className="cursor-pointer underline-offset-4 hover:underline focus-visible:underline">
                    {model.serialExample}
                  </button>
                </th>
                <td className={cell + ' border-t'}>{model.capacitiveRange} g</td>
                <td className={cell + ' border-t'}>{model.piezoelectricRange === null ? '—' : `${number.format(model.piezoelectricRange)} g`}</td>
                <td className={cell + ' whitespace-nowrap border-t'}>{model.battery}</td>
                <td className={cell + ' whitespace-nowrap border-t'}>{model.storage}</td>
                <td className={cell + ' border-t'}><span aria-label="Standard">✓</span></td>
                <td className={cell + ' whitespace-nowrap border-t font-semibold'}>{currency.format(model.priceEur)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

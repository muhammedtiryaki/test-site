import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { productPageAction } from './ProductPageLayout';

// Configurations and list prices from the public DynaDAQ VR collection.
const configurations = [
  { size: '16 GB', battery: '800 mAh', thickness: 22, price: 1750 },
  { size: '16 GB', battery: '1,600 mAh', thickness: 30, price: 2250 },
  { size: '32 GB', battery: '800 mAh', thickness: 22, price: 2250 },
  { size: '32 GB', battery: '1,600 mAh', thickness: 30, price: 2750 },
] as const;

const catalog = [
  ['VR1DA', 10, null, 'vr1da-1'], ['VR1DD', 40, null, 'vr1dd'],
  ['VR2DA', 10, null, 'vr2da-1'], ['VR2DD', 40, null, 'vr2dd-2'],
  ['VR3AM', 10, 50, 'vr3am'], ['VR3AN', 10, 100, 'vr3an'],
  ['VR3AU', 40, 50, 'vr3au'], ['VR3AV', 40, 100, 'vr3av'],
  ['VR4AM', 10, 50, 'vr4am'], ['VR4AN', 10, 100, 'vr4an'],
  ['VR4AU', 40, 50, 'vr4au'], ['VR4AV', 40, 100, 'vr4av'],
] as const;

const vrModels = catalog.map(([code, primary, secondary, handle]) => {
  const { size, battery, thickness, price } = configurations[Number(code[2]) - 1];
  return {
    code, size, battery, price,
    sensor: secondary ? 'Digital capacitive + piezoelectric' : 'Digital capacitive',
    range: secondary ? `±${primary} g / ±${secondary} g` : `±${primary} g`,
    rate: secondary ? '4 kHz / 20 kHz' : '4 kHz',
    dimensions: `48 × 48 × ${thickness} mm`,
    url: 'https://dynadaq.com/products/' + handle,
  };
});

const groups = [
  { title: 'Measurement', rows: [['Sensor type', 'sensor'], ['Measurement range', 'range'], ['Sample rate', 'rate']] },
  { title: 'Storage, battery & housing', rows: [['Onboard storage', 'size'], ['Battery capacity', 'battery'], ['Dimensions', 'dimensions']] },
] as const;

const currency = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
const labelCell = 'sticky left-0 z-10 w-[22%] border-r border-neutral-200 bg-inherit px-3 py-3 sm:px-4';

export function VrComparison() {
  const [selected, setSelected] = useState([1, 4, 11]);
  const models = selected.map((index) => vrModels[index]);

  return (
      <section aria-label="VR models">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-neutral-600 sm:text-base">Choose from {vrModels.length} VR models and compare their specifications side by side.</p>
          <a href="https://dynadaq.com/collections/vr" className={productPageAction}>
            View VR collection <ExternalLink className="size-4 text-[#f37421]" />
          </a>
        </div>
        <p className="mb-2 text-xs text-neutral-600 min-[1072px]:hidden">Scroll sideways to see all three models.</p>
        <div role="region" aria-label="VR model comparison" tabIndex={0}
          className="overflow-x-auto rounded-2xl border border-neutral-200 focus-visible:outline-[#f37421]">
          <table className="w-full min-w-[46rem] table-fixed border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="bg-[#F7F7F7]">
                <th scope="col" className={labelCell + ' align-bottom'}>
                  <span className="block text-base">Specifications</span>
                  <span className="mt-1 block text-xs font-normal text-neutral-600">Choose one model per column.</span>
                </th>
                {models.map((model, column) => (
                  <th key={column} scope="col" className="border-r border-neutral-200 bg-white p-4 last:border-r-0">
                    <select aria-label={`Model ${column + 1}`} value={selected[column]}
                      onChange={(event) => {
                        const next = Number(event.target.value);
                        setSelected((previous) => previous.map((index, i) => i === column ? next : index));
                      }}
                      className="w-full rounded-lg border border-neutral-200 bg-white p-2 font-semibold">
                      {vrModels.map(({ code }, index) => <option key={code} value={index}>{code}</option>)}
                    </select>
                    <span className="mt-2 block text-base font-bold tabular-nums">{currency.format(model.price)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map(({ title, rows }) => (
              <tbody key={title}>
                <tr>
                  <th scope="rowgroup" colSpan={4} className="border-y border-neutral-200 bg-[#EFEFEF] px-4 py-2 text-xs font-bold">
                    <span className="sticky left-4">{title}</span>
                  </th>
                </tr>
                {rows.map(([label, field]) => (
                  <tr key={field} className="bg-white odd:bg-[#F7F7F7]">
                    <th scope="row" className={labelCell + ' border-b font-semibold'}>{label}</th>
                    {models.map((model, index) => (
                      <td key={index} className="border-r border-b border-neutral-200 px-4 py-3 last:border-r-0">{model[field]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
            <tfoot>
              <tr className="bg-white">
                <td className={labelCell} />
                {models.map(({ code, url }, index) => (
                  <td key={index} className="border-r border-neutral-200 p-4 last:border-r-0">
                    <a className={productPageAction} href={url}>Shop {code}<ArrowRight className="size-4 text-[#f37421]" /></a>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="mt-3 text-xs text-neutral-600">Dual-sensor values are shown in digital capacitive / piezoelectric order.</p>
      </section>
  );
}

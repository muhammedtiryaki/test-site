import { useState } from 'react';
import { VR_MODELS, type ProductItem } from '../data/dynadaqData';

const number = new Intl.NumberFormat('en-IE');
const columns = ['Capacitive', 'Piezoelectric', 'Battery', 'Storage', 'IMU', 'Purchase'];
const cell = 'border-l border-neutral-200 px-3 py-2.5 sm:px-4';
const select = 'min-w-0 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm';
const action = 'font-semibold underline decoration-neutral-400 underline-offset-4 hover:decoration-current';
const capacitiveRanges = [...new Set(VR_MODELS.map((model) => model.capacitiveRange))];
const piezoRanges = [...new Set(VR_MODELS.flatMap((model) => model.piezoelectricRange ?? []))];
const batteryOptions = [...new Set(VR_MODELS.map((model) => model.battery))];
const storageOptions = [...new Set(VR_MODELS.map((model) => model.storage))];

export function VrComparison({ onSelectProduct }: { onSelectProduct: (product: ProductItem) => void }) {
  const [capacitive, setCapacitive] = useState('');
  const [piezo, setPiezo] = useState('');
  const [storage, setStorage] = useState('');
  const [battery, setBattery] = useState('');
  const hasFilters = Boolean(capacitive || piezo || storage || battery);
  const matchingModels = VR_MODELS.map((model, index) => ({ model, position: index + 1 })).filter(({ model }) =>
    (!capacitive || model.capacitiveRange === Number(capacitive)) &&
    (!piezo || (piezo === 'none' ? model.piezoelectricRange === null :
      piezo === 'included' ? model.piezoelectricRange !== null : model.piezoelectricRange === Number(piezo))) &&
    (!storage || model.storage === storage) &&
    (!battery || model.battery === battery),
  );

  function clearFilters() {
    setCapacitive('');
    setPiezo('');
    setStorage('');
    setBattery('');
  }

  return (
    <section aria-label="VR models" className="@container">
      <div className="mb-4 rounded-xl border border-neutral-200 bg-[#F7F7F7] p-4">
      <div className="mb-4">
        <h2 className="font-display text-lg font-semibold text-[#111315]">Find the model you need</h2>
        <p className="mt-0.5 text-sm text-neutral-600">Choose the range, sensor, battery and storage to narrow the list.</p>
      </div>
      <fieldset className="grid min-w-0 gap-3 @min-[36rem]:grid-cols-2 @min-[56rem]:grid-cols-4">
        <legend className="sr-only">Filter VR models</legend>
        <div className="grid gap-1.5 text-sm font-medium">
          <label htmlFor="vr-filter-capacitive">Capacitive range</label>
          <select id="vr-filter-capacitive" className={select} value={capacitive} onChange={(event) => setCapacitive(event.target.value)}>
            <option value="">Any range</option>
            {capacitiveRanges.map((range) => <option key={range} value={range}>{range} g</option>)}
          </select>
        </div>
        <div className="grid gap-1.5 text-sm font-medium">
          <label htmlFor="vr-filter-piezoelectric">Piezoelectric sensor</label>
          <select id="vr-filter-piezoelectric" className={select} value={piezo} onChange={(event) => setPiezo(event.target.value)}>
            <option value="">Any configuration</option>
            <option value="none">Without piezoelectric sensor</option>
            <option value="included">With piezoelectric sensor (any range)</option>
            {piezoRanges.map((range) => <option key={range} value={range}>{number.format(range)} g</option>)}
          </select>
        </div>
        <div className="grid gap-1.5 text-sm font-medium">
          <label htmlFor="vr-filter-battery">Battery</label>
          <select id="vr-filter-battery" className={select} value={battery} onChange={(event) => setBattery(event.target.value)}>
            <option value="">Any battery</option>
            {batteryOptions.map((capacity) => <option key={capacity}>{capacity}</option>)}
          </select>
        </div>
        <div className="grid gap-1.5 text-sm font-medium">
          <label htmlFor="vr-filter-storage">Storage</label>
          <select id="vr-filter-storage" className={select} value={storage} onChange={(event) => setStorage(event.target.value)}>
            <option value="">Any capacity</option>
            {storageOptions.map((capacity) => <option key={capacity}>{capacity}</option>)}
          </select>
        </div>
      </fieldset>
      </div>
      <div className={hasFilters ? 'mb-3 flex items-center justify-between gap-4 text-sm' : 'sr-only'}>
        <p role="status" className="text-neutral-600">
          {matchingModels.length === 0 ? 'No matching models. Change or clear the filters.' : `${matchingModels.length} of ${VR_MODELS.length} models`}
        </p>
        {hasFilters && <button type="button" onClick={clearFilters} className={action + ' shrink-0 cursor-pointer'}>Clear filters</button>}
      </div>
      {matchingModels.length > 0 && <>
      <p className="mb-2 text-xs text-neutral-600 @min-[52rem]:hidden">Scroll sideways to see all model details.</p>
      <div role="region" aria-label="VR model comparison" tabIndex={0}
        className="overflow-x-auto rounded-2xl border border-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-600">
        <table className="w-full min-w-[52rem] border-separate border-spacing-0 text-left text-sm tabular-nums">
          <thead className="bg-[#F3F3F3]">
            <tr className="bg-inherit">
              <th scope="col" className="w-12 px-3 py-3">No.</th>
              <th scope="col" className={cell + ' sticky left-0 z-10 w-48 border-r bg-inherit'}>Example serial number</th>
              {columns.map((column) => <th key={column} scope="col" className={cell}>{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {matchingModels.map(({ model, position }) => (
              <tr key={model.id} className="bg-white odd:bg-[#F7F7F7]">
                <td className="border-t border-neutral-200 px-3 py-2.5 text-neutral-600">{position}</td>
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
                <td className={cell + ' whitespace-nowrap border-t'}>
                  <a className={action} href={model.purchaseUrl ?? `mailto:dynalabs@dynalabs.com.tr?subject=${encodeURIComponent(`Availability of ${model.code}`)}`}>
                    {model.purchaseUrl ? 'Buy on DynaDAQ' : 'Request availability'}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </>}
    </section>
  );
}

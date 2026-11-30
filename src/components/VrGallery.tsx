import { useState } from 'react';
import { SmartImage } from './SmartImage';

const base = import.meta.env.BASE_URL + 'dynadaq/';
const views = ['Angled view', 'Angled view, USB side', 'Side view with USB Type-C', 'Top face with axes'];

const models = [
  { id: '800', label: '800 mAh', size: '48 × 48 × 22 mm', images: [1, 2, 3, 4].map((n) => base + `vr-800mah-${n}.webp`) },
  { id: '1600', label: '1,600 mAh', size: '48 × 48 × 30 mm', images: [1, 2, 3, 4].map((n) => base + `vr-1600mah-${n}.webp`) },
];

export function VrGallery() {
  const [modelId, setModelId] = useState('800');
  const [index, setIndex] = useState(0);
  const model = models.find(({ id }) => id === modelId) ?? models[0];

  return (
    <div>
      <div role="radiogroup" aria-label="Battery version" className="inline-flex rounded-lg border border-neutral-200 p-0.5 text-sm">
        {models.map(({ id, label }) => (
          <button key={id} type="button" role="radio" aria-checked={id === modelId}
            onClick={() => { setModelId(id); setIndex(0); }}
            className={'rounded-md px-3.5 py-1.5 font-semibold transition-colors ' + (id === modelId ? 'bg-[#f37421] text-white' : 'text-neutral-700 hover:bg-[#f37421]/10')}>
            {label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-neutral-600">{model.size} · {views[index]}</p>
      <div className="mt-3 grid h-72 place-items-center overflow-hidden rounded-xl bg-[#F7F7F7] outline-1 -outline-offset-1 outline-black/10 sm:h-96">
        <SmartImage src={model.images[index]} alt={`DynaDAQ VR ${model.label} – ${views[index]}`} className="max-h-full max-w-full object-contain p-4" />
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {model.images.map((src, i) => (
          <li key={src}>
            <button type="button" onClick={() => setIndex(i)} aria-label={views[i]} aria-current={i === index}
              className={'grid h-16 w-full place-items-center overflow-hidden rounded-lg bg-[#F7F7F7] outline-1 -outline-offset-1 transition-[outline-color] sm:h-20 ' + (i === index ? 'outline-2 outline-[#f37421]' : 'outline-black/10 hover:outline-[#f37421]/60')}>
              <SmartImage src={src} alt="" className="max-h-full max-w-full object-contain p-1.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

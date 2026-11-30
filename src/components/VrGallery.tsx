import { useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
  const count = model.images.length;
  const go = (next: number) => setIndex((next + count) % count);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') go(index - 1);
    if (event.key === 'ArrowRight') go(index + 1);
  };
  const arrow = 'grid size-8 place-items-center rounded-full bg-white text-neutral-700 shadow-sm transition-[transform,color] hover:text-[#f37421] active:scale-[0.94]';

  return (
    <div role="group" aria-label="VR photos" onKeyDown={onKeyDown}>
      <div role="radiogroup" aria-label="Battery version" className="inline-flex rounded-lg border border-neutral-200 p-0.5 text-xs">
        {models.map(({ id, label }) => (
          <button key={id} type="button" role="radio" aria-checked={id === modelId}
            onClick={() => { setModelId(id); setIndex(0); }}
            className={'rounded-md px-3 py-1.5 font-semibold transition-colors ' + (id === modelId ? 'bg-[#f37421] text-white' : 'text-neutral-700 hover:bg-[#f37421]/10')}>
            {label}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:gap-3">
        <ul className="grid grid-cols-4 gap-2 sm:flex sm:w-14 sm:shrink-0 sm:flex-col">
          {model.images.map((src, i) => (
            <li key={src}>
              <button type="button" onClick={() => setIndex(i)} aria-label={views[i]} aria-current={i === index}
                className={'grid h-12 w-full place-items-center overflow-hidden rounded-lg bg-[#F7F7F7] outline-1 -outline-offset-1 transition-[outline-color] sm:h-14 ' + (i === index ? 'outline-2 outline-[#f37421]' : 'outline-black/10 hover:outline-[#f37421]/60')}>
                <SmartImage src={src} alt="" className="h-8 w-auto max-w-full object-contain sm:h-10" />
              </button>
            </li>
          ))}
        </ul>
        <div className="relative grid min-w-0 flex-1 place-items-center rounded-xl bg-[#F7F7F7] p-3 pb-12">
          <SmartImage src={model.images[index]} alt={`DynaDAQ VR ${model.label} – ${views[index]}`} className="h-52 w-auto max-w-full object-contain sm:h-64" />
          <p className="absolute left-3 bottom-3 text-xs text-neutral-600">{model.size}</p>
          <div className="absolute right-3 bottom-3 flex gap-2">
            <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} className={arrow}><ChevronLeft className="size-4" /></button>
            <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} className={arrow}><ChevronRight className="size-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

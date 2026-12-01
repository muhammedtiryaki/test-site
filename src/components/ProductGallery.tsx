import { useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SmartImage } from './SmartImage';

export interface GalleryVariant {
  id: string;
  label: string;
  images: readonly string[];
}

interface ProductGalleryProps {
  name: string;
  variants: readonly GalleryVariant[];
  large?: boolean;
}

export function ProductGallery({ name, variants, large }: ProductGalleryProps) {
  const [variantId, setVariantId] = useState(variants[0].id);
  const [index, setIndex] = useState(0);
  const variant = variants.find(({ id }) => id === variantId) ?? variants[0];
  const count = variant.images.length;
  const go = (next: number) => setIndex((next + count) % count);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') go(index - 1);
    if (event.key === 'ArrowRight') go(index + 1);
  };
  const arrow = 'grid size-8 place-items-center rounded-full bg-white text-neutral-700 shadow-sm transition-[transform,color] hover:text-[#f37421] active:scale-[0.94]';
  const label = variants.length > 1 ? `${name} ${variant.label}` : name;

  return (
    <div role="group" aria-label={name + ' photos'} onKeyDown={onKeyDown} className={large ? 'lg:mx-auto lg:w-full lg:max-w-[37rem]' : undefined}>
      <div className="flex flex-col-reverse gap-2 sm:flex-row-reverse sm:gap-3">
        <ul className="grid grid-cols-4 gap-2 sm:flex sm:w-14 sm:shrink-0 sm:flex-col">
          {variant.images.map((src, i) => (
            <li key={src}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`${label} photo ${i + 1}`} aria-current={i === index}
                className={'grid h-12 w-full place-items-center overflow-hidden rounded-lg bg-[#F7F7F7] outline-1 -outline-offset-1 transition-[outline-color] sm:h-14 ' + (i === index ? 'outline-2 outline-[#f37421]' : 'outline-black/10 hover:outline-[#f37421]/60')}>
                <SmartImage src={src} alt="" className="h-8 w-auto max-w-full object-contain sm:h-10" />
              </button>
            </li>
          ))}
        </ul>
        <div className={'relative grid min-w-0 flex-1 place-items-center rounded-xl bg-[#F7F7F7] p-1' + (large ? ' min-h-64 lg:min-h-[clamp(20rem,26vw,23rem)]' : '')}>
          <SmartImage src={variant.images[index]} alt={`DynaDAQ ${label}, photo ${index + 1} of ${count}`}
            className={large ? 'absolute inset-0 size-full object-contain p-2 sm:p-3' : 'h-auto max-h-64 w-80 max-w-full object-contain'} />
          <div className="absolute right-2 bottom-2 flex gap-2">
            <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} className={arrow}><ChevronLeft className="size-4" /></button>
            <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} className={arrow}><ChevronRight className="size-4" /></button>
          </div>
        </div>
      </div>
      {variants.length > 1 && (
        <div role="radiogroup" aria-label="Version" className="mt-2 ml-auto flex w-fit rounded-lg border border-neutral-200 p-0.5 text-xs">
          {variants.map(({ id, label: text }) => (
            <button key={id} type="button" role="radio" aria-checked={id === variantId}
              onClick={() => { setVariantId(id); setIndex(0); }}
              className={'rounded-md px-3 py-1.5 font-semibold transition-colors ' + (id === variantId ? 'bg-[#f37421] text-white' : 'text-neutral-700 hover:bg-[#f37421]/10')}>
              {text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

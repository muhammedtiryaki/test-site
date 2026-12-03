import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, PageId, ProductFamily } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';

interface HeroCarouselProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  onNavigate: (page: PageId, options?: { shopFamily?: ProductFamily }) => void;
}

const arrowClassName = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111315] transition-[border-color,color,transform] hover:border-[#f37421] hover:text-[#a4430b] active:scale-[0.96] cursor-pointer';

export function HeroCarousel({ activeIndex, onSelect, onNavigate }: HeroCarouselProps) {
  const total = HERO_SLIDES.length;

  return (
    <section aria-label="DynaDAQ product highlights" aria-roledescription="carousel" className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-page px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-[#FAFAFA]">
          <div className="isolate grid overflow-hidden">
            {HERO_SLIDES.map((slide, index) => {
              const active = index === activeIndex;
              const Heading = index === 0 ? 'h1' : 'h2';

              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={`col-start-1 row-start-1 grid min-w-0 grid-rows-[auto_1fr] bg-[#FAFAFA] sm:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] sm:grid-rows-1 motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${active ? 'z-10 translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F5F6] sm:aspect-auto sm:min-h-[17rem] lg:min-h-[clamp(27rem,34vw,544px)]">
                    <SmartImage src={slide.image} alt={slide.alt} className="absolute inset-0 h-full w-full object-cover" />
                  </div>

                  <div className="relative flex min-w-0 flex-col justify-center px-4 py-4 sm:px-5 md:px-6 lg:px-9 lg:py-8 xl:px-11">
                    {slide.id === 'vr-family' && (
                      <div className="pointer-events-none mb-2 w-full max-w-56 sm:max-w-72 lg:mb-3 lg:max-w-none xl:mr-[9%] xl:-ml-[48%] xl:w-auto">
                        <svg viewBox="0 0 800 60" preserveAspectRatio="none" aria-hidden="true" className="block h-7 w-full text-[#f37421] lg:h-10 xl:h-14">
                          <path
                            d="M2 34 L24 34 36 33 47 35 57 29 68 17 75 6 82 22 95 42 105 54 116 30 126 41 137 27 146 19 153 37 161 30 170 38 180 33 188 36 197 29 205 34 215 31 224 34 243 33 256 35 270 31 281 34 297 33 311 34 323 32 341 34 362 34 379 33 391 35 407 33 423 34 441 33 458 32 470 23 478 9 488 27 500 41 513 29 526 14 535 3 543 46 554 33 566 22 581 14 592 9 603 32 614 47 625 34 640 21 649 32 659 46 670 39 681 23 692 32 703 25 715 35 726 30 739 34 752 32 766 34 780 33 798 34"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                      </div>
                    )}
                    <div className="space-y-2 lg:space-y-3">
                      <p className="text-xs font-semibold text-[#f37421] lg:text-sm">{slide.eyebrow}</p>
                      <Heading className="font-display text-[clamp(1.5rem,6.7vw,1.875rem)] leading-[1.15] font-semibold tracking-tight text-[#111315] text-balance sm:text-[clamp(1.5rem,3.7vw,2.25rem)] lg:leading-tight xl:text-5xl">
                        {slide.title}
                      </Heading>
                      <p className="max-w-lg text-sm leading-relaxed text-neutral-700 lg:text-base">{slide.description}</p>
                      {slide.features && (
                        <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 border-t border-neutral-200 pt-2 text-xs leading-snug text-neutral-700 lg:gap-x-3 lg:gap-y-2.5 lg:pt-3 lg:text-sm">
                          {slide.features.map((feature) => (
                            <li key={feature} className="flex min-w-0 items-baseline gap-2">
                              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#f37421]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(slide.targetPage, { shopFamily: slide.shopFamily })}
                      className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#f37421] px-4 py-2.5 text-sm font-semibold text-white transition-[box-shadow,transform] hover:shadow-sm active:scale-[0.96] cursor-pointer sm:self-start lg:mt-5"
                    >
                      {slide.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 border-t border-neutral-200 bg-white px-3 py-1.5 lg:gap-4 lg:px-4 lg:py-2">
            <button type="button" aria-label="Previous slide" onClick={() => onSelect((activeIndex + total - 1) % total)} className={arrowClassName}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex items-center">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onSelect(index)}
                  aria-label={`Slide ${index + 1}: ${slide.title}`}
                  aria-pressed={activeIndex === index}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md cursor-pointer"
                >
                  <span className={`h-1.5 rounded-full transition-[width,background-color] ${activeIndex === index ? 'w-6 bg-[#f37421]' : 'w-2 bg-neutral-300'}`} />
                </button>
              ))}
            </div>
            <button type="button" aria-label="Next slide" onClick={() => onSelect((activeIndex + 1) % total)} className={arrowClassName}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

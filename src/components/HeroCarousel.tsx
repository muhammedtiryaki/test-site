import { useEffect, useState } from 'react';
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
  const [paused, setPaused] = useState(false);

  // Next slide every 3 seconds; waits while the pointer or keyboard focus is on the carousel.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => onSelect((activeIndex + 1) % total), 3000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, total, onSelect]);

  return (
    <section
      onPointerEnter={(event) => event.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={(event) => event.target.matches(':focus-visible') && setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="DynaDAQ product highlights" aria-roledescription="carousel" className="border-b border-neutral-200 bg-white">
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
                  className={`col-start-1 row-start-1 grid min-w-0 grid-rows-[auto_1fr] bg-[#FAFAFA] sm:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] sm:grid-rows-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${active ? 'z-10 translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F5F6] sm:aspect-auto sm:min-h-[17rem] lg:min-h-[clamp(27rem,34vw,544px)]">
                    <SmartImage
                      src={slide.image}
                      alt={slide.alt}
                      className={`absolute inset-0 h-full w-full ${slide.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                    />
                  </div>

                  <div className="relative flex min-w-0 flex-col justify-center px-4 py-4 sm:px-5 md:px-6 lg:px-9 lg:py-8 xl:px-11">
                    {slide.id === 'vr-family' && (
                      <div className="pointer-events-none mb-2 w-full max-w-56 sm:max-w-72 lg:mb-3 lg:max-w-none xl:mr-[9%] xl:-ml-[48%] xl:w-auto">
                        <svg
                          viewBox="0 0 800 60"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className={`block h-7 w-full text-[#f37421] lg:h-10 xl:h-14 ${active ? 'motion-safe:animate-[vr-wave-reveal_1.35s_linear_both]' : ''}`}
                        >
                          <path
                            d="M2 31 L18 31 25 30 31 32 39 26 47 36 54 29 61 32
                              68 13 76 48 84 22 91 35 99 28 107 32 115 29 123 33 130 26
                              138 39 146 5 153 54 161 21 168 38 176 26 184 34 192 28 199 32
                              206 22 213 38 221 14 228 44 236 24 244 35 251 28 260 31 270 30
                              278 33 287 25 294 36 301 23 308 40 315 9 322 51 330 22 338 37
                              346 28 354 33 362 26 370 35 377 24 384 41 392 6 399 55
                              407 20 414 38 422 23 429 36 437 27 445 34 453 28 462 31 471 30
                              480 32 487 26 494 35 501 25 509 39 516 9 523 52 531 22 538 36
                              545 27 553 34 562 30 570 32 578 24 585 38 593 17 600 45 608 24
                              616 34 624 28 632 36 640 23 648 42 655 4 662 55 670 21 678 38
                              686 24 694 35 702 28 710 33 718 27 725 36 732 25 739 38 747 15
                              754 43 762 25 770 35 778 29 786 32 792 30 798 31"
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
                      <Heading className="font-display text-[clamp(1.5rem,6.7vw,1.875rem)] leading-[1.15] font-semibold tracking-tight text-[#111315] text-balance sm:text-[clamp(1.5rem,3.7vw,2.25rem)] lg:text-[clamp(1.75rem,2.5vw,3rem)] lg:leading-tight">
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
              <ChevronLeft className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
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
              <ChevronRight className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

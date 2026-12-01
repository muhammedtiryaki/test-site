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
      <div className="mx-auto max-w-[1280px] px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        <div className="relative overflow-hidden rounded-xl border border-neutral-200 bg-[#FAFAFA] sm:rounded-2xl">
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
                  className={`col-start-1 row-start-1 grid min-w-0 grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] bg-[#FAFAFA] sm:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${active ? 'z-10 translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'}`}
                >
                  <div className="relative overflow-hidden bg-[#F4F5F6] sm:min-h-[17rem] lg:min-h-[27rem]">
                    <SmartImage src={slide.image} alt={slide.alt} className="absolute inset-0 h-full w-full object-contain sm:object-cover" />
                  </div>

                  <div className="flex min-w-0 flex-col justify-center px-2.5 py-3 sm:px-5 sm:py-4 md:px-6 lg:px-9 lg:py-8 xl:px-11">
                    <div className="space-y-2 lg:space-y-3">
                      <p className="text-[11px] font-semibold text-[#f37421] sm:text-xs lg:text-sm">{slide.eyebrow}</p>
                      <Heading className="font-display text-[clamp(1.125rem,5.3vw,1.5rem)] leading-[1.15] font-semibold tracking-tight text-[#111315] text-balance sm:text-[clamp(1.5rem,3.7vw,2.25rem)] lg:leading-tight xl:text-5xl">
                        {slide.title}
                      </Heading>
                      <p className="max-w-lg text-xs leading-relaxed text-neutral-700 sm:text-sm lg:text-base">{slide.description}</p>
                      {slide.features && (
                        <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 border-t border-neutral-200 pt-2 text-[11px] leading-snug text-neutral-700 sm:text-xs lg:gap-x-3 lg:gap-y-2.5 lg:pt-3 lg:text-sm">
                          {slide.features.map((feature) => (
                            <li key={feature} className="flex min-w-0 items-baseline gap-1 sm:gap-2">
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
                      className="mt-3 inline-flex min-h-11 max-w-full items-center justify-center gap-1.5 self-start rounded-lg bg-[#f37421] px-2.5 py-2 text-xs font-semibold text-white transition-[box-shadow,transform] hover:shadow-sm active:scale-[0.96] cursor-pointer sm:mt-4 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm lg:mt-5"
                    >
                      {slide.cta}
                      <ArrowRight className="size-3 shrink-0 sm:size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 border-t border-neutral-200 bg-white px-3 py-1 sm:py-1.5 lg:gap-4 lg:px-4 lg:py-2">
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
                  <span className={`h-1.5 rounded-full transition-[width,background-color] ${activeIndex === index ? 'w-4 bg-[#f37421] sm:w-6' : 'w-2 bg-neutral-400 sm:bg-neutral-300'}`} />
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

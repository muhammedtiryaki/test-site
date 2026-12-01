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
                  className={`col-start-1 row-start-1 grid min-w-0 grid-rows-[auto_1fr] bg-[#FAFAFA] sm:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] sm:grid-rows-1 motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${active ? 'z-10 translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'}`}
                >
                  <div className="relative aspect-[1.85/1] overflow-hidden bg-[#F4F5F6] sm:aspect-auto sm:min-h-[17rem] lg:min-h-[27rem]">
                    <SmartImage src={slide.image} alt={slide.alt} className={`absolute inset-0 h-full w-full ${slide.id === 'vr-family' ? 'object-contain max-sm:scale-[1.15] sm:object-cover' : 'object-cover'}`} />
                  </div>

                  <div className="flex min-w-0 flex-col justify-center px-4 py-4 sm:px-5 md:px-6 lg:px-9 lg:py-8 xl:px-11">
                    <div className="space-y-2 max-sm:my-auto lg:space-y-3">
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
                      className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-[#f37421] px-4 py-2.5 text-sm font-semibold text-white transition-[box-shadow,transform] hover:shadow-sm active:scale-[0.96] cursor-pointer max-sm:max-w-[calc(100%-5.5rem)] sm:mt-4 lg:mt-5"
                    >
                      {slide.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="absolute right-4 bottom-4 z-20 flex items-center justify-center sm:static sm:gap-2 sm:border-t sm:border-neutral-200 sm:bg-white sm:px-3 sm:py-1.5 lg:gap-4 lg:px-4 lg:py-2">
            <button type="button" aria-label="Previous slide" onClick={() => onSelect((activeIndex + total - 1) % total)} className={arrowClassName + ' max-sm:hidden'}>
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
            <button type="button" aria-label="Next slide" onClick={() => onSelect((activeIndex + 1) % total)} className={arrowClassName + ' max-sm:hidden'}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

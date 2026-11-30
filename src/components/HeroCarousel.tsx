import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, PageId, ProductFamily } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';

interface HeroCarouselProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  onNavigate: (page: PageId, options?: { shopFamily?: ProductFamily }) => void;
}

const arrowClassName = 'pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111315] transition-[border-color,color,transform] hover:border-[#f37421] hover:text-[#a4430b] active:scale-[0.96] cursor-pointer';

export function HeroCarousel({ activeIndex, onSelect, onNavigate }: HeroCarouselProps) {
  const total = HERO_SLIDES.length;

  return (
    <section aria-label="DynaDAQ product highlights" aria-roledescription="carousel" className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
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
                  className={`col-start-1 row-start-1 grid min-w-0 grid-rows-[auto_1fr] bg-[#FAFAFA] md:grid-cols-[1.12fr_1fr] md:grid-rows-1 motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${active ? 'z-10 translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'}`}
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-[#F4F5F6] md:aspect-auto md:min-h-[22rem] lg:min-h-[27rem]">
                    <SmartImage src={slide.image} alt={slide.alt} className="absolute inset-0 h-full w-full object-cover" />
                  </div>

                  <div className="flex min-w-0 flex-col justify-center px-5 py-6 sm:px-8 sm:py-8 md:px-6 lg:px-9 xl:px-11">
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-[#f37421]">{slide.eyebrow}</p>
                      <Heading className="font-display text-3xl leading-tight font-semibold tracking-tight text-[#111315] text-balance sm:text-4xl xl:text-5xl">
                        {slide.title}
                      </Heading>
                      <p className="max-w-lg text-base leading-relaxed text-neutral-700">{slide.description}</p>
                      {slide.features && (
                        <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-neutral-200 pt-3 text-sm leading-snug text-neutral-700">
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
                      className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-lg bg-[#f37421] px-4 py-2.5 text-sm font-semibold text-white transition-[box-shadow,transform] hover:shadow-sm active:scale-[0.96] cursor-pointer"
                    >
                      {slide.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex aspect-4/3 items-center justify-between px-2 md:static md:aspect-auto md:justify-center md:gap-4 md:border-t md:border-neutral-200 md:bg-white md:px-4 md:py-2">
            <button type="button" aria-label="Previous slide" onClick={() => onSelect((activeIndex + total - 1) % total)} className={arrowClassName}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="pointer-events-auto absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-white/90 md:static md:translate-x-0 md:bg-transparent">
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

import type { ReactNode } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export const productPageAction = 'inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-semibold transition-[border-color,transform] hover:border-[#f37421] active:scale-[0.96]';
export const productSectionHeading = 'text-2xl font-semibold tracking-tight md:text-[28px]';
export const productSectionBlock = 'scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9';
export const productOverviewBlock = 'mt-7 grid gap-5 border-t border-neutral-200 pt-7 lg:gap-10';

export type ProductView = 'overview' | 'specifications' | 'compare';

export function productSectionLinks(
  sections: ReadonlyArray<readonly [string, string]>,
  view: ProductView,
  openOverview: (sectionId: string) => void,
) {
  return sections.map(([id, label]) => [id, label, view === 'overview' ? undefined : () => openOverview(id)] as const);
}

interface ProductPageLayoutProps {
  title: string;
  hideTitle?: boolean;
  headingPlacement?: 'banner' | 'content' | 'custom';
  subtitle: string;
  onBack?: () => void;
  navigationLabel: string;
  sections: ReadonlyArray<readonly [string, string, (() => void)?]>;
  currentSection?: string;
  documents?: ReadonlyArray<{ label: string; url?: string; targetId?: string; action?: () => void }>;
  children: ReactNode;
}

const itemClass = 'w-full rounded px-2 py-2 text-left text-sm text-neutral-700 hover:bg-[#f37421]/10 hover:text-[#f37421] focus-visible:outline-[#f37421]';

const linkIcon = <ExternalLink aria-hidden="true" className="size-3 shrink-0 text-[#f37421]" />;

export function jumpToSection(id: string) {
  const section = document.getElementById(id);
  section?.focus({ preventScroll: true });
  section?.scrollIntoView({ block: 'start' });
}

export function ProductPageHeading({ title, subtitle, hideTitle }: Pick<ProductPageLayoutProps, 'title' | 'subtitle' | 'hideTitle'>) {
  return (
    <>
      <h1 className={hideTitle ? 'sr-only' : 'text-xl font-bold leading-tight tracking-tight text-[#111315] sm:text-2xl lg:text-[28px]'}>{title}</h1>
      {subtitle && <p className={'text-sm text-neutral-600' + (hideTitle ? '' : ' mt-1')}>{subtitle}</p>}
    </>
  );
}

export function ProductPageLayout({ title, hideTitle, subtitle, headingPlacement = 'banner', onBack, navigationLabel, sections, currentSection, documents, children }: ProductPageLayoutProps) {
  const pageWidth = 'mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8';
  return (
    <div className="bg-white">
      {headingPlacement === 'banner' && <header className="border-b border-neutral-200 bg-[#F7F7F7]">
        <div className={pageWidth + ' py-4 sm:py-5'}>
          {onBack && (
            <button type="button" onClick={onBack} className="mb-4 inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-[#111315]">
              <ArrowLeft className="size-4 text-[#f37421]" /> All products
            </button>
          )}
          <ProductPageHeading title={title} subtitle={subtitle} hideTitle={hideTitle} />
        </div>
      </header>}
      <div className={pageWidth + ' grid gap-7 py-7 md:grid-cols-[10.5rem_minmax(0,1fr)] md:pt-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12 lg:py-9'}>
        <aside className={(headingPlacement === 'banner' ? '' : 'md:mt-[4.9375rem] ') + 'min-w-0 self-start md:sticky md:top-24 md:max-h-[calc(100dvh-7rem)] md:overflow-y-auto'}>
          <nav aria-label={navigationLabel} className="border-y border-neutral-200 py-3 md:border-y-0 md:border-r md:py-0 md:pr-5">
            <ul className="grid grid-cols-2 gap-x-3 min-[560px]:grid-cols-3 md:grid-cols-1">
              {sections.map(([id, label, action]) => (
                <li key={id}>
                  <button type="button" onClick={action ?? (() => jumpToSection(id))}
                    aria-current={currentSection === id ? 'page' : undefined}
                    className={itemClass + (currentSection === id ? ' bg-[#f37421]/10 font-semibold text-[#f37421] shadow-[inset_2px_0_0_#f37421]' : ' font-medium')}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
            {documents && documents.length > 0 && (
              <ul className="mt-2 grid grid-cols-2 gap-x-3 border-t border-neutral-200 pt-2 min-[560px]:grid-cols-3 md:grid-cols-1">
                {documents.map(({ label, url, targetId, action }) => (
                  <li key={label}>
                    {url ? (
                      <a href={url} target="_blank" rel="noreferrer" className={itemClass + ' flex items-center gap-2'}>
                        <span>{label}</span>{linkIcon}
                      </a>
                    ) : action || targetId ? (
                      <button type="button" onClick={action ?? (() => jumpToSection(targetId!))} className={itemClass + ' flex items-center gap-2'}><span>{label}</span>{linkIcon}</button>
                    ) : (
                      <span aria-disabled="true" className="flex items-center gap-2 px-2 py-2 text-sm text-neutral-500"><span>{label}</span>{linkIcon}<span className="sr-only"> (unavailable)</span></span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </nav>
        </aside>
        <article className="min-w-0">
          {headingPlacement === 'content' && (
            <header className="mb-5">
              <ProductPageHeading title={title} subtitle={subtitle} hideTitle={hideTitle} />
            </header>
          )}
          {children}
        </article>
      </div>
    </div>
  );
}

export function ProductOverviewIntro({ title, subtitle, children, media }: { title: string; subtitle: string; children: ReactNode; media: ReactNode }) {
  return (
    <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(16rem,48%)] sm:gap-8 lg:grid-cols-[minmax(0,min(44%,36rem))_minmax(0,1fr)]">
      <div className="space-y-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
        <header className="mb-5">
          <ProductPageHeading title={title} subtitle={subtitle} />
        </header>
        {children}
      </div>
      {media}
    </div>
  );
}

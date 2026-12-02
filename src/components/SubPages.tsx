import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import {
  APPLICATION_AREAS,
  CONTACT_INFO,
  DOWNLOAD_ITEMS,
  DYNADAQ_IMAGES,
  NEWS_ARTICLES,
  NewsArticle,
  PageId,
  PRODUCT_FAMILIES,
  PRODUCTS,
  ProductFamily,
  ProductItem,
  QUALITY_POLICY_POINTS,
} from '../data/dynadaqData';
import { SmartImage } from './SmartImage';
import { ProductFamilyPhoto } from './ProductFamilyPhoto';
import { DynaDaqOnePage, type SoftwareView } from './DynaDaqOnePage';
import { StoreBadgeButton } from './DownloadBadges';
import { HardwareProductPage } from './HardwareProductPage';
import { jumpToSection } from './ProductPageLayout';
import { VrProductPage } from './VrProductPage';

interface SubPagesProps {
  page: Exclude<PageId, 'home'>;
  selectedAppId: string | null;
  initialShopFilter: ProductFamily;
  onSelectAppId: (id: string | null) => void;
  onNavigate: (page: PageId, options?: { appId?: string | null; shopFamily?: ProductFamily }) => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

const SOFTWARE_VIEWS: Partial<Record<PageId, SoftwareView>> = {
  software: 'overview',
  'software-requirements': 'requirements',
  'software-downloads': 'downloads',
  'software-training': 'training',
};

export function SubPages({
  page,
  selectedAppId,
  initialShopFilter,
  onSelectAppId,
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onSelectArticle,
}: SubPagesProps) {
  const [shopFilter, setShopFilter] = useState<ProductFamily>(initialShopFilter);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactComment, setContactComment] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const pendingSection = useRef<{ page: PageId; id: string } | null>(null);

  useEffect(() => {
    setShopFilter(initialShopFilter);
  }, [initialShopFilter, page]);

  useEffect(() => {
    const target = pendingSection.current;
    pendingSection.current = null;
    if (target?.page === page) jumpToSection(target.id);
  }, [page]);

  function openProductSection(product: PageId, id: string) {
    pendingSection.current = { page: product, id };
    onNavigate(product);
  }

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactEmail.includes('@') || !contactComment.trim()) {
      setContactStatus('error');
      return;
    }
    setContactStatus('sent');
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactComment('');
  };

  if (page === 'products') {
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="border-b border-neutral-200 pb-6 space-y-2">
            <p className="text-sm text-[#f37421] font-semibold">
              DynaDAQ Hardware & Software
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              Products
            </h1>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_FAMILIES.map((family) => (
              <article
                key={family.id}
                className="bg-[#FAFAFA] border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(family.targetPage)}
                    className="block w-full aspect-[4/3] bg-white border-b border-neutral-200 overflow-hidden cursor-pointer"
                  >
                    <ProductFamilyPhoto family={family} />
                  </button>
                  <div className="p-5 space-y-2.5">
                    <h2 className="font-display text-lg font-semibold text-[#111315]">
                      {family.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {family.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate(family.targetPage)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f37421] hover:text-[#dc6314] cursor-pointer"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', { shopFamily: family.id })}
                    className="text-xs font-medium text-neutral-600 hover:text-[#111315] cursor-pointer"
                  >
                    Shop
                  </button>
                </div>
              </article>
            ))}

            {/* 4th card: DynaDAQ ONE - Software */}
            <article className="bg-[#FAFAFA] border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('software')}
                  className="block w-full aspect-[4/3] bg-white border-b border-neutral-200 overflow-hidden cursor-pointer"
                >
                  <SmartImage
                    src={DYNADAQ_IMAGES.oneAnalyzeFft}
                    alt="DynaDAQ ONE - Software"
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="p-5 space-y-2.5">
                  <h2 className="font-display text-lg font-semibold text-[#111315]">
                    DynaDAQ ONE - Software
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    DynaDAQ One recognises Dynalabs devices over USB, manages their settings, and
                    shows the data as live plots and FFT.
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigate('software')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f37421] hover:text-[#dc6314] cursor-pointer"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('downloads')}
                  className="text-xs font-medium text-neutral-600 hover:text-[#111315] cursor-pointer"
                >
                  Download
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    );
  }

  const softwareView = SOFTWARE_VIEWS[page];
  if (softwareView) {
    return <DynaDaqOnePage view={softwareView} onNavigate={onNavigate} />;
  }

  if (page === 'product-vr' || page === 'specifications-vr' || page === 'compare-vr') {
    return (
      <VrProductPage onShop={() => onNavigate('shop', { shopFamily: 'vr' })} onCompare={() => onNavigate('compare-vr')}
        onOverview={(id) => openProductSection('product-vr', id)} onSpecifications={() => onNavigate('specifications-vr')} onOpenOne={() => onNavigate('software')}
        onSelectProduct={onSelectProduct}
        view={page === 'compare-vr' ? 'compare' : page === 'specifications-vr' ? 'specifications' : 'overview'} />
    );
  }


  if (page === 'product-bps' || page === 'specifications-bps' || page === 'compare-bps') {
    const bpsModels = PRODUCTS.filter((p) => p.family === 'bps');
    return (
      <HardwareProductPage onShop={() => onNavigate('shop', { shopFamily: 'bps' })} family="bps" onCompare={() => onNavigate('compare-bps')}
        onOverview={(id) => openProductSection('product-bps', id)} onSpecifications={() => onNavigate('specifications-bps')} onOpenOne={() => onNavigate('software')}
        view={page === 'compare-bps' ? 'compare' : page === 'specifications-bps' ? 'specifications' : 'overview'}>
          {/* Available Models */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-sm text-[#f37421] font-semibold">
                  Order Online
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#111315] mt-1">
                  Available BPS Models
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shop', { shopFamily: 'bps' })}
                className="text-sm font-semibold text-[#f37421] hover:text-[#dc6314] inline-flex items-center gap-1.5 cursor-pointer"
              >
                Open BPS Shop
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {bpsModels.map((m) => (
                <article
                  key={m.id}
                  className="bg-[#FAFAFA] border border-neutral-200 rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#f37421]/60 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(m)}
                        className="font-display text-lg font-semibold text-[#111315] hover:text-[#f37421] cursor-pointer"
                      >
                        {m.code}
                      </button>
                      <span className="tabular-nums text-base font-semibold text-[#f37421]">
                        €{m.priceEur.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed">{m.tagline}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(m)}
                      className="py-2 text-xs font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:border-neutral-400 cursor-pointer"
                    >
                      Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(m)}
                      className="py-2 text-xs font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] rounded-lg cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
      </HardwareProductPage>
    );
  }


  if (page === 'product-vdl' || page === 'specifications-vdl') {
    const vdlModel = PRODUCTS.find((p) => p.id === 'vdl') ?? PRODUCTS[0];
    return (
      <HardwareProductPage onShop={() => onNavigate('shop', { shopFamily: 'vdl' })} family="vdl"
        onOverview={(id) => openProductSection('product-vdl', id)} onSpecifications={() => onNavigate('specifications-vdl')} onOpenOne={() => onNavigate('software')}
        view={page === 'specifications-vdl' ? 'specifications' : 'overview'}>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onAddToCart(vdlModel)}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] cursor-pointer"
                >
                  Add VDL to Cart (€1,750.00)
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(vdlModel)}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium text-[#111315] border border-neutral-300 hover:border-[#f37421] cursor-pointer"
                >
                  Product details
                </button>
              </div>
      </HardwareProductPage>
    );
  }


  if (page === 'applications') {
    const activeApp = selectedAppId
      ? APPLICATION_AREAS.find((a) => a.id === selectedAppId) ?? null
      : null;

    if (!activeApp) {
      return (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="border-b border-neutral-200 pb-6 max-w-3xl">
              <p className="text-sm text-[#f37421] font-semibold">
                Applications
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] mt-1">
                Application Areas
              </h1>
              <p className="text-base text-neutral-600 mt-3 leading-relaxed">
                Explore how DynaDAQ standalone vibration recorders, GNSS performance modules, and
                vehicle data loggers solve demanding test and monitoring challenges.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {APPLICATION_AREAS.map((area) => (
                <article
                  key={area.id}
                  className="group bg-[#FAFAFA] border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectAppId(area.id)}
                      className="block w-full aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-neutral-200 cursor-pointer"
                    >
                      <SmartImage
                        src={area.image}
                        alt={area.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    </button>
                    <div className="p-6 space-y-2.5">
                      <h2 className="font-display text-lg font-semibold text-[#111315]">
                        <button
                          type="button"
                          onClick={() => onSelectAppId(area.id)}
                          className="text-left hover:text-[#f37421] transition-colors cursor-pointer"
                        >
                          {area.title}
                        </button>
                      </h2>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {area.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onSelectAppId(area.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f37421] hover:text-[#dc6314] cursor-pointer"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    }

    const relatedProducts = PRODUCTS.filter((p) => activeApp.relatedProductIds.includes(p.id));

    return (
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Top Breadcrumb + Clean Switcher */}
          <div className="space-y-5 border-b border-neutral-200 pb-6">
            <button
              type="button"
              onClick={() => onSelectAppId(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-[#f37421] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Application Areas
            </button>

            <div className="flex flex-wrap gap-2">
              {APPLICATION_AREAS.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => onSelectAppId(area.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    activeApp.id === area.id
                      ? 'bg-[#f37421] text-white border-[#f37421]'
                      : 'bg-[#FAFAFA] text-neutral-700 border-neutral-200 hover:border-[#f37421]/60 hover:text-[#111315]'
                  }`}
                >
                  {area.title}
                </button>
              ))}
            </div>
          </div>

          {/* Application Hero Split */}
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
              <SmartImage
                src={activeApp.image}
                alt={activeApp.title}
                className="w-full aspect-[16/10] object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm text-[#f37421] font-semibold">
                Application Area
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] leading-tight">
                {activeApp.title}
              </h1>
              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                {activeApp.fullDescription.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors cursor-pointer"
                >
                  Request Application Advice
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Related Products with Product Images & Specs */}
          <div className="pt-10 border-t border-neutral-200 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-[#f37421] font-semibold">
                  Recommended Hardware
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#111315] mt-1">
                  Related Products
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shop', { shopFamily: 'all' })}
                className="text-sm font-medium text-[#111315] hover:text-[#f37421] inline-flex items-center gap-1.5 cursor-pointer"
              >
                Browse Full Shop
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((prod) => (
                <article
                  key={prod.id}
                  className="border border-neutral-200 rounded-xl bg-[#FAFAFA] overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(prod)}
                      className="block w-full aspect-[4/3] bg-white border-b border-neutral-200 p-4 cursor-pointer"
                    >
                      <SmartImage
                        src={prod.image}
                        alt={prod.code}
                        className="w-full h-full object-contain"
                      />
                    </button>
                    <div className="p-5 space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(prod)}
                          className="font-display text-lg font-semibold text-[#111315] hover:text-[#f37421] cursor-pointer"
                        >
                          {prod.code}
                        </button>
                        <span className="tabular-nums text-sm font-semibold text-[#f37421]">
                          €{prod.priceEur.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                        {prod.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(prod)}
                      className="py-2 text-xs font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:border-neutral-400 cursor-pointer"
                    >
                      Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(prod)}
                      className="py-2 text-xs font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] rounded-lg cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (page === 'shop') {
    const filtered =
      shopFilter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.family === shopFilter);

    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-200 pb-6">
            <div>
              <p className="text-sm text-[#f37421] font-semibold">
                Shop
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] mt-1">
                DynaDAQ Hardware Catalog
              </h1>
            </div>

            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 border border-neutral-200 rounded-lg self-start md:self-auto"
              role="tablist"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'vr', label: 'VR' },
                  { id: 'bps', label: 'BPS' },
                  { id: 'vdl', label: 'VDL' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={shopFilter === tab.id}
                  onClick={() => setShopFilter(tab.id)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    shopFilter === tab.id
                      ? 'bg-[#f37421] text-white'
                      : 'text-neutral-600 hover:text-[#111315]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="bg-[#FAFAFA] border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block w-full aspect-[4/3] bg-white overflow-hidden border-b border-neutral-200 cursor-pointer"
                  >
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain p-[6%]"
                    />
                  </button>

                  <div className="p-5 space-y-2">
                    <div className="text-xs tabular-nums text-neutral-500">
                      {product.familyLabel} ·{' '}
                      <span className="text-[#f37421] font-medium">{product.code}</span>
                    </div>
                    <h2 className="font-display text-base font-semibold text-[#111315] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#f37421] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h2>
                    <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                      {product.tagline}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-4 bg-white border-t border-neutral-200 flex items-center justify-between gap-2">
                  <span className="tabular-nums text-base font-semibold text-[#111315]">
                    €{product.priceEur.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (page === 'downloads') {
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="border-b border-neutral-200 pb-6">
            <p className="text-sm text-[#f37421] font-semibold">
              Software & Documentation
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] mt-1">
              Downloads
            </h1>
          </div>

          <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl bg-[#FAFAFA]">
            {DOWNLOAD_ITEMS.map((item) => (
              <div
                key={item.id}
                className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs tabular-nums text-[#f37421]">{item.category}</div>
                  <h2 className="font-display text-lg font-semibold text-[#111315]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-neutral-600">{item.description}</p>
                </div>

                {item.category === 'Software' ? (
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-center">
                    <StoreBadgeButton
                      href={item.href}
                      platform="windows"
                      eyebrow="For Windows"
                      label="Download Now"
                    />
                    {'androidHref' in item && item.androidHref && (
                      <StoreBadgeButton
                        href={item.androidHref}
                        platform="android"
                        eyebrow="Get It For"
                        label="Android App"
                      />
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    {item.actionLabel}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (page === 'about') {
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="border-b border-neutral-200 pb-6 space-y-2">
            <p className="text-sm text-[#f37421] font-semibold">
              About Us
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              DynaDAQ – Measure Every Moment of Motion.
            </h1>
          </div>

          <div className="space-y-5 text-neutral-700 leading-relaxed text-base">
            <p>
              DynaDAQ is a measurement technology brand developed by Dynalabs, focused on providing
              reliable and practical solutions for data acquisition, vibration monitoring, and motion
              measurement.
            </p>
            <p>
              Our product family includes a range of compact and versatile devices designed for
              different measurement needs, from vibration and shock recording to GPS-based speed
              measurement and vehicle data logging.
            </p>
            <p>
              Designed for both laboratory and field applications, DynaDAQ solutions combine reliable
              hardware with user-friendly software to make data collection, real-time monitoring,
              and data analysis easier and more efficient.
            </p>
            <p>
              We aim to develop practical measurement technologies that help engineers, researchers,
              and industry professionals better understand the behavior of the systems they test and
              monitor.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 pt-4">
            {[
              {
                title: 'Intentional design',
                desc: 'We create with intention. Our products solve real problems with clean design and honest materials.',
              },
              {
                title: 'Quality first',
                desc: 'We obsess over the details and strive to deliver the best products at the best prices, every time.',
              },
              {
                title: 'Customer care',
                desc: "We're always on your side: keeping our loyal customers happy is our top priority and number one goal.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#FAFAFA] border border-neutral-200 rounded-xl p-6 space-y-2"
              >
                <h2 className="font-display text-lg font-semibold text-[#111315]">{item.title}</h2>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (page === 'quality-policy') {
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-neutral-200 pb-6 space-y-2">
            <p className="text-sm text-[#f37421] font-semibold">
              {CONTACT_INFO.company}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              Quality Policy
            </h1>
          </div>

          <ul className="space-y-3 border border-neutral-200 rounded-xl p-6 sm:p-8 bg-[#FAFAFA]">
            {QUALITY_POLICY_POINTS.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 leading-relaxed">
                <span className="tabular-nums text-xs font-semibold text-[#f37421] pt-1">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (page === 'certificates') {
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-neutral-200 pb-6 space-y-2">
            <p className="text-sm text-[#f37421] font-semibold">
              Compliance & Standards
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              Certificates
            </h1>
          </div>

          <div className="border border-neutral-200 rounded-xl p-6 sm:p-8 bg-[#FAFAFA] space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#111315]">
              Certificate ISO 9001:2015
            </h2>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              The ISO 9001 certification demonstrates that an organization has established a Quality
              Management System that meets the high standards set by the International Organization
              for Standardization, resulting in quality, planned, and customer-focused operations.
            </p>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              As DynaLabs, we have implemented the ISO 9001:2015 Quality Management System to provide
              our customers with planned and high-quality services. As of October 9, 2024, we have
              successfully completed the audit process conducted by TÜV AUSTRIA within the scope of
              Electrodynamic Shaker Systems and Sensor Design and Manufacturing.
            </p>
            <img
              src={DYNADAQ_IMAGES.isoCertificate}
              alt="DynaLabs ISO 9001:2015 certificate issued by TÜV Austria"
              width={1200}
              height={1694}
              decoding="async"
              className="mx-auto h-auto max-h-[75svh] w-auto max-w-full object-contain"
            />
            <a
              href={CONTACT_INFO.isoPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314]"
            >
              View ISO 9001:2015 Certificate (PDF)
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (page === 'news') {
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="border-b border-neutral-200 pb-6">
            <p className="text-sm text-[#f37421] font-semibold">
              Articles & News
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] mt-1">
              News
            </h1>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-[#FAFAFA] border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="block w-full aspect-[16/9] bg-white border-b border-neutral-200 overflow-hidden cursor-pointer"
                  >
                    <SmartImage
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="p-6 space-y-3">
                    <h2 className="font-display text-xl font-semibold text-[#111315]">
                      {article.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed">{article.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f37421] hover:text-[#dc6314] cursor-pointer"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="border-b border-neutral-200 pb-6">
          <p className="text-sm text-[#f37421] font-semibold">
            Get in Touch
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] mt-1">
            Contact
          </h1>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3 text-sm text-neutral-700">
              <div className="text-xs font-semibold text-neutral-500">
                Mail
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#f37421]" />
                  <span>General:</span>
                  <a href={`mailto:${CONTACT_INFO.emails.general}`} className="tabular-nums hover:text-[#f37421]">
                    {CONTACT_INFO.emails.general}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#f37421]" />
                  <span>Sales:</span>
                  <a href={`mailto:${CONTACT_INFO.emails.sales}`} className="tabular-nums hover:text-[#f37421]">
                    {CONTACT_INFO.emails.sales}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#f37421]" />
                  <span>Technical Support:</span>
                  <a href={`mailto:${CONTACT_INFO.emails.support}`} className="tabular-nums hover:text-[#f37421]">
                    {CONTACT_INFO.emails.support}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-neutral-700">
              <div className="text-xs font-semibold text-neutral-500">
                Phone
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#f37421]" />
                <a href="tel:+903123862189" className="hover:text-[#f37421]">
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="space-y-2 text-sm text-neutral-700">
              <div className="text-xs font-semibold text-neutral-500">
                Address
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#f37421] shrink-0 mt-1" />
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FAFAFA] border border-neutral-200 rounded-xl p-6 sm:p-8">
            {contactStatus === 'sent' ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h2 className="font-display text-xl font-semibold text-[#111315]">
                  Message Submitted
                </h2>
                <p className="text-sm text-neutral-600">
                  Thank you for contacting DynaDAQ. Our team will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setContactStatus('idle')}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#f37421] rounded-lg cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {contactStatus === 'error' && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                    Please provide a valid email address and comment.
                  </p>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 bg-white focus:outline-none focus:border-[#f37421]"
                  />
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Email *"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 bg-white focus:outline-none focus:border-[#f37421]"
                  />
                </div>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Phone"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 bg-white focus:outline-none focus:border-[#f37421]"
                />
                <textarea
                  rows={4}
                  required
                  value={contactComment}
                  onChange={(e) => setContactComment(e.target.value)}
                  placeholder="Comment *"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-300 bg-white focus:outline-none focus:border-[#f37421]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

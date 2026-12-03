import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  APPLICATION_AREAS,
  CONTACT_INFO,
  DYNADAQ_IMAGES,
  NEWS_ARTICLES,
  NewsArticle,
  PageId,
  PRODUCT_FAMILIES,
  ProductFamily,
  ProductItem,
  TRUSTED_LOGOS,
  VR_CAPABILITIES,
} from './data/dynadaqData';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { SmartImage } from './components/SmartImage';
import { ProductFamilyPhoto } from './components/ProductFamilyPhoto';
import { DynaDaqOneWorkbench } from './components/DynaDaqOneWorkbench';
import { QuoteVideoBackground } from './components/QuoteVideoBackground';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { ArticleModal } from './components/ArticleModal';
import { SubPages } from './components/SubPages';

const productRoutes = [
  'product-vr', 'product-bps', 'product-vdl', 'specifications-vr', 'specifications-bps',
  'specifications-vdl', 'product-usb', 'specifications-usb', 'software', 'software-requirements', 'software-downloads',
  'software-training', 'compare-vr', 'compare-bps',
] as const;
const getProductRoute = () =>
  // Training lessons (#training-…) belong to the Training page.
  window.location.hash.startsWith('#training-')
    ? 'software-training'
    : productRoutes.find((page) => page === window.location.hash.slice(1));

const HOME_PRODUCTS = [
  ...PRODUCT_FAMILIES.map((family) => ({ key: family.id, title: family.title, description: family.description, targetPage: family.targetPage, family })),
  {
    key: 'usb',
    title: 'Digital USB Accelerometer',
    description: 'Triaxial MEMS accelerometer with a direct USB connection for live vibration measurement and recording.',
    targetPage: 'product-usb' as PageId,
    family: null,
  },
];

const slideButton = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111315] hover:border-[#f37421] hover:text-[#a4430b] cursor-pointer';

export default function App() {
  const productTrack = useRef<HTMLDivElement>(null);
  const settleTimer = useRef(0);
  // The cards are rendered three times; the view is kept on the middle copy so it never reaches an end.
  const productSetWidth = (track: HTMLDivElement) =>
    (track.children[HOME_PRODUCTS.length] as HTMLElement).offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
  const recentreProducts = () => {
    const track = productTrack.current;
    if (!track) return;
    const width = productSetWidth(track);
    // Jumping by exactly one set shows the same cards, so the jump cannot be seen.
    if (track.scrollLeft < width - 2) track.scrollLeft += width;
    else if (track.scrollLeft >= 2 * width - 2) track.scrollLeft -= width;
  };
  const handleProductScroll = () => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(recentreProducts, 120);
  };
  const slideProducts = (direction: 1 | -1) => {
    const track = productTrack.current;
    if (!track) return;
    const step = productSetWidth(track) / HOME_PRODUCTS.length;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };
  const [currentPage, setCurrentPage] = useState<PageId>(() => getProductRoute() ?? 'home');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [shopFilter, setShopFilter] = useState<ProductFamily>('all');
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'sent'>('idle');

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const syncPage = () => {
      setCurrentPage(getProductRoute() ?? window.history.state?.dynadaqPage ?? 'home');
    };
    window.addEventListener('popstate', syncPage);
    return () => window.removeEventListener('popstate', syncPage);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') return;
    const start = () => {
      const track = productTrack.current;
      if (track) track.scrollLeft = productSetWidth(track);
    };
    start();
    window.addEventListener('resize', start);
    return () => window.removeEventListener('resize', start);
  }, [currentPage]);

  const navigateTo = (
    page: PageId,
    options?: { appId?: string | null; shopFamily?: ProductFamily }
  ) => {
    if (page === 'applications') {
      setSelectedAppId(options?.appId ?? null);
    } else if (options?.appId !== undefined) {
      setSelectedAppId(options.appId);
    }
    if (options?.shopFamily) setShopFilter(options.shopFamily);
    const url = new URL(window.location.href);
    url.hash = productRoutes.some((route) => route === page) ? page : '';
    if (url.href !== window.location.href) {
      window.history.replaceState({ dynadaqPage: currentPage }, '');
      window.history.pushState({ dynadaqPage: page }, '', url);
      window.dispatchEvent(new Event('dynadaq:navigate'));
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApplication = (appId: string) => {
    navigateTo('applications', { appId });
  };

  const handleAddToCart = (product: ProductItem) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setToastMsg(`${product.code} added to cart.`);
    window.setTimeout(() => setToastMsg(null), 3000);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveCart = (productId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('sent');
    setNewsletterEmail('');
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#111315] flex flex-col">
      <Navbar
        currentPage={currentPage}
        cartCount={totalCartCount}
        onNavigate={navigateTo}
        onOpenCart={() => setCartOpen(true)}
        onSelectProduct={setSelectedProduct}
        onSelectArticle={setSelectedArticle}
      />

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 bg-white text-[#111315] px-4 py-3 rounded-lg shadow-lg border border-neutral-200 text-xs font-medium"
        >
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#f37421] hover:underline font-semibold cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}

      <main className="flex-1">
        {currentPage !== 'home' ? (
          <SubPages
            page={currentPage}
            selectedAppId={selectedAppId}
            initialShopFilter={shopFilter}
            onSelectAppId={setSelectedAppId}
            onNavigate={navigateTo}
            onSelectProduct={setSelectedProduct}
            onAddToCart={handleAddToCart}
            onSelectArticle={setSelectedArticle}
          />
        ) : (
          <>
            <HeroCarousel activeIndex={heroIndex} onSelect={setHeroIndex} onNavigate={navigateTo} />

            {/* 2. SOFTWARE: DYNADAQ ONE */}
            <DynaDaqOneWorkbench onNavigate={navigateTo} />

            {/* 3. PRODUCTS (NO PRICES ON HOMEPAGE — EXACT 3 FAMILY CARDS) */}
            <section className="py-20 lg:py-24 bg-white border-b border-neutral-200">
              <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
                  <div>
                    <p className="text-sm font-semibold text-[#f37421]">
                      Hardware Family
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] mt-1">
                      Products
                    </h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigateTo('products')}
                      className="text-sm font-medium text-[#111315] hover:text-[#f37421] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      View All Products
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div ref={productTrack} onScroll={handleProductScroll} className="flex gap-7 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none]">
                  {[0, 1, 2].flatMap((copy) => HOME_PRODUCTS.map((product) => (
                    <article
                      key={`${copy}-${product.key}`}
                      className="group shrink-0 snap-start w-[85%] sm:w-[calc((100%-1.75rem)/2)] lg:w-[calc((100%-3.5rem)/3)] bg-[#FAFAFA] border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => navigateTo(product.targetPage)}
                          className="block w-full aspect-[4/3] bg-white overflow-hidden cursor-pointer border-b border-neutral-200"
                        >
                          {product.family ? (
                            <ProductFamilyPhoto family={product.family} />
                          ) : (
                            <SmartImage src={`${import.meta.env.BASE_URL}dynadaq/usb-sensor-closeup.webp`} alt={product.title} className="w-full h-full object-contain p-3" />
                          )}
                        </button>

                        <div className="p-6 space-y-3">
                          <h3 className="font-display text-xl font-semibold text-[#111315]">
                            {product.title}
                          </h3>
                          <p className="text-sm text-neutral-600 leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6">
                        <button
                          type="button"
                          onClick={() => navigateTo(product.targetPage)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f37421] hover:text-[#dc6314] transition-colors cursor-pointer"
                        >
                          Learn More
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  )))}
                </div>
                  <button type="button" aria-label="Previous product" onClick={() => slideProducts(-1)} className={slideButton + ' absolute top-[38%] -translate-y-1/2 -left-3 lg:-left-6 shadow-md'}>
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button type="button" aria-label="Next product" onClick={() => slideProducts(1)} className={slideButton + ' absolute top-[38%] -translate-y-1/2 -right-3 lg:-right-6 shadow-md'}>
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>

            {/* 4. APPLICATION AREAS (EXACT 6 CARDS & IMAGES) */}
            <section className="py-20 lg:py-24 bg-[#FAFAFA] border-b border-neutral-200">
              <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="border-b border-neutral-200 pb-6">
                  <p className="text-sm font-semibold text-[#f37421]">
                    Engineering Capabilities
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] mt-1">
                    Application Areas
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {APPLICATION_AREAS.map((area) => (
                    <article
                      key={area.id}
                      className="bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-neutral-300 transition-colors"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => handleOpenApplication(area.id)}
                          className="block w-full aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-neutral-200 cursor-pointer"
                        >
                          <SmartImage
                            src={area.image}
                            alt={area.title}
                            className="w-full h-full object-cover"
                          />
                        </button>
                        <div className="p-6 space-y-2.5">
                          <h3 className="font-display text-lg font-semibold text-[#111315]">
                            {area.title}
                          </h3>
                          <p className="text-sm text-neutral-600 leading-relaxed">
                            {area.shortDescription}
                          </p>
                        </div>
                      </div>
                      <div className="px-6 pb-6">
                        <button
                          type="button"
                          onClick={() => handleOpenApplication(area.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f37421] hover:text-[#dc6314] cursor-pointer"
                        >
                          Learn More
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. SIGNATURE PRODUCT (VIDEO BACKGROUND SHOWCASE) & CORE CAPABILITIES BANNER */}
            <section className="py-16 lg:py-20 bg-white border-b border-neutral-200">
              <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Signature Product with Subtle Plexus Video Background */}
                <div className="relative rounded-2xl overflow-hidden border border-neutral-200 bg-[#F4F4F5]">
                  <video
                    src={DYNADAQ_IMAGES.showcaseVideo}
                    poster={DYNADAQ_IMAGES.videoThumb}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-white/55 via-white/35 to-white/75 pointer-events-none"
                  />

                  <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center px-6 sm:px-10 lg:px-14 py-12 lg:py-16">
                    <div className="lg:col-span-5 flex items-center justify-center">
                      <SmartImage
                        src={DYNADAQ_IMAGES.signatureProductVr}
                        alt="DynaDAQ VR compact triaxial vibration recorder"
                        className="w-full max-w-[280px] sm:max-w-[320px] h-auto object-contain drop-shadow-sm"
                      />
                    </div>

                    <div className="lg:col-span-7 max-w-xl space-y-4 text-center lg:text-left mx-auto lg:mx-0">
                      <p className="text-sm font-semibold text-[#f37421]">
                        DynaDAQ VR Series
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] text-balance">
                        Our signature product.
                      </h2>
                      <p className="text-base text-neutral-700 leading-relaxed">
                        Made with care and unconditionally loved by our customers, this signature
                        bestseller exceeds all expectations.
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => navigateTo('shop', { shopFamily: 'vr' })}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] shadow-sm transition-colors cursor-pointer"
                        >
                          Shop now
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <section
                  aria-label="DynaDAQ VR capabilities"
                  className="relative isolate overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6 lg:px-8 lg:py-12 xl:px-12"
                >
                  <SmartImage
                    src={DYNADAQ_IMAGES.vrCapabilities}
                    alt="Hand holding a black DynaDAQ VR recorder"
                    className="mx-auto block h-[clamp(12rem,38vw,18rem)] w-auto max-w-full object-contain object-bottom lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-[26%] lg:z-10 lg:m-0 lg:h-full lg:w-[26%]"
                  />
                  <ul className="space-y-3">
                    {VR_CAPABILITIES.map(({ title, description }) => (
                      <li
                        key={title}
                        className="space-y-2 rounded-xl border border-neutral-200 bg-[#FAFAFA] px-5 py-4 lg:grid lg:min-h-28 lg:grid-cols-[22%_32%_minmax(0,1fr)] lg:items-center lg:space-y-0 lg:px-6 lg:py-5"
                      >
                        <h3 className="relative pl-3.5 font-display text-xl font-semibold text-[#111315] before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:rounded-full before:bg-[#f37421] before:content-[''] xl:text-2xl">
                          {title}
                        </h3>
                        <p className="text-base leading-relaxed text-neutral-700 lg:col-start-3">
                          {description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </section>

            <div className="bg-[#FAFAFA] pt-10 sm:pt-12 lg:pt-14">
              <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
                <figure className="relative isolate overflow-hidden rounded-2xl border border-neutral-200 bg-white px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
                  <QuoteVideoBackground />
                  <blockquote className="relative border-l-[3px] border-[#f37421] pl-4 font-display text-lg leading-relaxed font-medium text-[#111315] sm:pl-6 sm:text-xl lg:text-2xl">
                    “We develop advanced measurement technologies prepared to your testing needs,
                    delivering reliable data acquisition, motion insight, and field-ready solutions
                    engineered for demanding environments.”
                  </blockquote>
                  <figcaption className="relative mt-3 pl-5 text-sm font-semibold text-neutral-600 sm:pl-7">
                    DynaDAQ
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* 7. NEWS (EXACT 2 ARTICLES & IMAGES) */}
            <section className="py-20 lg:py-24 bg-[#FAFAFA] border-b border-neutral-200">
              <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
                  <div>
                    <p className="text-sm font-semibold text-[#f37421]">
                      Articles & Updates
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] mt-1">
                      News
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('news')}
                    className="text-sm font-medium text-[#111315] hover:text-[#f37421] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    All Articles
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {NEWS_ARTICLES.map((article) => (
                    <article
                      key={article.id}
                      className="bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedArticle(article)}
                          className="block w-full aspect-[16/9] bg-neutral-100 overflow-hidden border-b border-neutral-200 cursor-pointer"
                        >
                          <SmartImage
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        </button>
                        <div className="p-6 space-y-3">
                          <h3 className="font-display text-xl font-semibold text-[#111315] leading-snug">
                            <button
                              type="button"
                              onClick={() => setSelectedArticle(article)}
                              className="text-left hover:text-[#f37421] transition-colors cursor-pointer"
                            >
                              {article.title}
                            </button>
                          </h3>
                          <p className="text-sm text-neutral-600 leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6">
                        <button
                          type="button"
                          onClick={() => setSelectedArticle(article)}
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

            <section aria-label="Partners" className="w-full bg-white py-12 sm:py-16 border-b border-neutral-200 overflow-hidden">
              <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10"
                  />

                  <div className="animate-marquee items-center py-2">
                    {[0, 1].map((trackIdx) => (
                      <div
                        key={trackIdx}
                        aria-hidden={trackIdx === 1}
                        className="flex items-center shrink-0 gap-14 sm:gap-20 md:gap-24 pr-14 sm:pr-20 md:pr-24"
                      >
                        {TRUSTED_LOGOS.map((partner) => (
                          <div
                            key={`${trackIdx}-${partner.name}`}
                            title={partner.name}
                            className="flex items-center justify-center px-2 py-2 transition-[opacity,filter,transform] duration-300 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 hover:scale-105 shrink-0"
                          >
                            <SmartImage
                              src={partner.src}
                              alt={partner.name}
                              className="h-8 sm:h-10 md:h-11 w-auto max-w-[160px] object-contain mix-blend-multiply select-none"
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 8. STAY UPDATED */}
            <section className="py-16 bg-white border-b border-neutral-200">
              <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111315]">
                    Stay Updated
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600">
                    Get updates on new features, application notes, and best practices for vibration
                    & shock testing.
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Email"
                      className="flex-1 px-4 py-3 text-sm rounded-lg border border-neutral-300 focus:outline-none focus:border-[#f37421]"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Sign up
                    </button>
                  </form>
                  {newsletterStatus === 'error' && (
                    <p className="text-xs text-rose-600 mt-2">Please enter a valid email address.</p>
                  )}
                  {newsletterStatus === 'sent' && (
                    <p className="text-xs text-emerald-700 mt-2">
                      Subscribed for DynaDAQ updates and application notes.
                    </p>
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* CLEAN LIGHT FOOTER */}
      <footer className="bg-[#F4F5F6] text-neutral-700 py-14 border-t border-neutral-200">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10 pb-10 border-b border-neutral-200">
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="font-display text-xl font-bold text-[#111315] cursor-pointer"
            >
              Dyna<span className="text-[#f37421]">DAQ</span>
            </button>
            <p className="text-xs text-neutral-600 leading-relaxed max-w-md">
              {CONTACT_INFO.footerSummary}
            </p>
            <div className="space-y-2 text-xs text-neutral-600 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f37421] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#f37421] shrink-0" />
                <a href={`mailto:${CONTACT_INFO.emails.general}`} className="hover:text-[#111315]">
                  {CONTACT_INFO.emails.general}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#f37421] shrink-0" />
                <a href="tel:+903123862189" className="hover:text-[#111315] font-semibold">
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 -ml-2">
              <a
                href={CONTACT_INFO.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="DynaDAQ on YouTube"
                title="YouTube"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#FF0000] hover:bg-neutral-200/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={CONTACT_INFO.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="DynaDAQ on LinkedIn"
                title="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#0A66C2] hover:bg-neutral-200/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.85 1.637-1.751 3.37-1.751 3.601 0 4.267 2.37 4.267 4.892v6.249zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-sm font-semibold text-[#111315]">
              Company
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>
                <button type="button" onClick={() => navigateTo('home')} className="hover:text-[#f37421] cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('about')} className="hover:text-[#f37421] cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('contact')} className="hover:text-[#f37421] cursor-pointer">
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('news')} className="hover:text-[#f37421] cursor-pointer">
                  Articles & News
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('quality-policy')} className="hover:text-[#f37421] cursor-pointer">
                  Quality Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('certificates')} className="hover:text-[#f37421] cursor-pointer">
                  Certificates
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-sm font-semibold text-[#111315]">
              Hardware & Solutions
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>
                <button type="button" onClick={() => navigateTo('products')} className="hover:text-[#f37421] cursor-pointer">
                  Products
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('software')} className="hover:text-[#f37421] cursor-pointer">
                  DynaDAQ One
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('applications')} className="hover:text-[#f37421] cursor-pointer">
                  Applications
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('shop', { shopFamily: 'all' })} className="hover:text-[#f37421] cursor-pointer">
                  Shop
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('downloads')} className="hover:text-[#f37421] cursor-pointer">
                  Downloads
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <button
              type="button"
              onClick={() => navigateTo('certificates')}
              aria-label="ISO 9001:2015 certified. View certificate"
              title="DynaLabs ISO 9001:2015 certificate (TÜV Austria)"
              className="inline-block cursor-pointer transition-opacity hover:opacity-80"
            >
              <SmartImage
                loading="lazy"
                src={DYNADAQ_IMAGES.isoBadge}
                alt=""
                width={247}
                height={322}
                className="h-40 w-auto"
              />
            </button>
          </div>
        </div>

        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500">
          <span>© 2026 Dynadaq</span>
          <SmartImage
            src={DYNADAQ_IMAGES.paymentCards}
            alt="Visa and Mastercard"
            className="h-6 w-auto object-contain"
          />
        </div>
      </footer>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveCart}
        onClear={() => setCartItems([])}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}

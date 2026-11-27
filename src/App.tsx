import { FormEvent, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  APPLICATION_AREAS,
  CONTACT_INFO,
  DYNADAQ_IMAGES,
  HERO_SLIDES,
  NEWS_ARTICLES,
  NewsArticle,
  PageId,
  PRODUCT_FAMILIES,
  ProductFamily,
  ProductItem,
  TRUSTED_LOGOS,
} from './data/dynadaqData';
import { Navbar } from './components/Navbar';
import { SmartImage } from './components/SmartImage';
import { DynaDaqOneWorkbench } from './components/DynaDaqOneWorkbench';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { ArticleModal } from './components/ArticleModal';
import { SubPages } from './components/SubPages';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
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

  const activeSlide = HERO_SLIDES[heroIndex] ?? HERO_SLIDES[0];
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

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
            {/* 1. HERO SLIDESHOW WITH MODERN ON-IMAGE CONTROLS (NO BOTTOM BAR) */}
            <section className="bg-white border-b border-neutral-200">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
                <div className="relative rounded-2xl overflow-hidden border border-neutral-200 bg-[#F7F7F8] group">
                  <button
                    type="button"
                    onClick={() => navigateTo(activeSlide.targetPage)}
                    aria-label={activeSlide.title}
                    className="block w-full cursor-pointer"
                  >
                    <SmartImage
                      src={activeSlide.image}
                      alt={activeSlide.alt}
                      className="w-full h-auto block object-contain"
                    />
                  </button>

                  {/* Left / Right Modern Overlay Arrows */}
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIndex(
                        (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                      )
                    }
                    aria-label="Previous slide"
                    className="absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-[#f37421] text-[#111315] hover:text-white shadow-md backdrop-blur-sm inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next slide"
                    className="absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-[#f37421] text-[#111315] hover:text-white shadow-md backdrop-blur-sm inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Modern On-Image Slide Indicators */}
                  <div className="absolute inset-x-0 bottom-4 px-5 flex items-center justify-center pointer-events-none">
                    <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-sm border border-neutral-200/80 shadow-sm">
                      {HERO_SLIDES.map((slide, idx) => (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setHeroIndex(idx)}
                          aria-label={`Slide ${idx + 1}: ${slide.title}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === heroIndex
                              ? 'w-7 bg-[#f37421]'
                              : 'w-2.5 bg-neutral-300 hover:bg-neutral-500'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. SOFTWARE: DYNADAQ ONE */}
            <DynaDaqOneWorkbench onNavigate={navigateTo} />

            {/* 3. PRODUCTS (NO PRICES ON HOMEPAGE — EXACT 3 FAMILY CARDS) */}
            <section className="py-20 lg:py-24 bg-white border-b border-neutral-200">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
                  <div>
                    <p className="text-sm font-semibold text-[#f37421]">
                      Hardware Family
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] mt-1">
                      Products
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('products')}
                    className="text-sm font-medium text-[#111315] hover:text-[#f37421] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    View All Products
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-7">
                  {PRODUCT_FAMILIES.map((family) => (
                    <article
                      key={family.id}
                      className="group bg-[#FAFAFA] border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#f37421]/60 transition-colors"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => navigateTo(family.targetPage)}
                          className="block w-full aspect-[4/3] bg-white overflow-hidden cursor-pointer border-b border-neutral-200"
                        >
                          <SmartImage
                            src={family.image}
                            alt={family.title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                          />
                        </button>

                        <div className="p-6 space-y-3">
                          <h3 className="font-display text-xl font-semibold text-[#111315]">
                            {family.title}
                          </h3>
                          <p className="text-sm text-neutral-600 leading-relaxed">
                            {family.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6">
                        <button
                          type="button"
                          onClick={() => navigateTo(family.targetPage)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f37421] hover:text-[#dc6314] transition-colors cursor-pointer"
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

            {/* 4. APPLICATION AREAS (EXACT 6 CARDS & IMAGES) */}
            <section className="py-20 lg:py-24 bg-[#FAFAFA] border-b border-neutral-200">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
                        src={DYNADAQ_IMAGES.showcaseBanner}
                        alt="DynaDAQ VR compact triaxial vibration recorder"
                        className="w-full max-w-[280px] sm:max-w-[320px] h-auto object-contain mix-blend-multiply drop-shadow-sm"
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

                {/* Data Acquisition / Data Logger / Easy Analyze Visual Banner */}
                <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-white">
                  <SmartImage
                    src={DYNADAQ_IMAGES.signatureVr}
                    alt="Data Acquisition, Data Logger, and Easy Analyze — DynaDAQ VR"
                    className="w-full h-auto block object-contain"
                  />
                </div>
              </div>
            </section>

            {/* 6. QUOTE BANNER & THEY TRUST US */}
            <section className="relative bg-neutral-900 text-white border-b border-neutral-200 overflow-hidden">
              <div className="absolute inset-0">
                <SmartImage
                  src={DYNADAQ_IMAGES.quoteBg}
                  alt=""
                  className="w-full h-full object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/45 to-black/55" />
              </div>
              <div className="relative max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
                <blockquote className="font-display text-2xl sm:text-3xl font-medium leading-snug text-white text-balance">
                  “We develop advanced measurement technologies prepared to your testing needs,
                  delivering reliable data acquisition, motion insight, and field-ready solutions
                  engineered for demanding environments.”
                </blockquote>
                <div className="text-sm font-semibold text-[#f37421] font-medium">DynaDAQ</div>
              </div>
            </section>

            <section className="w-full bg-white py-12 sm:py-16 border-b border-neutral-200 overflow-hidden">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 sm:mb-12">
                  <p className="text-xs tracking-wide uppercase text-neutral-500 font-semibold leading-relaxed">
                    THEY TRUST US
                  </p>
                </div>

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
                            className="flex items-center justify-center px-2 py-2 transition-all duration-300 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 hover:scale-105 shrink-0"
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

            {/* 7. NEWS (EXACT 2 ARTICLES & IMAGES) */}
            <section className="py-20 lg:py-24 bg-[#FAFAFA] border-b border-neutral-200">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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

            {/* 8. STAY UPDATED */}
            <section className="py-16 bg-white border-b border-neutral-200">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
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
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10 pb-10 border-b border-neutral-200">
          <div className="md:col-span-5 space-y-4">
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
            <div className="flex items-center gap-4 pt-2 text-xs font-medium">
              <a
                href={CONTACT_INFO.social.youtube}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-700 hover:text-[#f37421]"
              >
                YouTube
              </a>
              <span className="text-neutral-300">|</span>
              <a
                href={CONTACT_INFO.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-700 hover:text-[#f37421]"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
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

          <div className="md:col-span-4 space-y-3">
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
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500">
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

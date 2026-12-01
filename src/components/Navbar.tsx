import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Menu,
  Package,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  APPLICATION_AREAS,
  NEWS_ARTICLES,
  NewsArticle,
  PageId,
  PRODUCTS,
  ProductFamily,
  ProductItem,
} from '../data/dynadaqData';

interface NavbarProps {
  currentPage: PageId;
  cartCount: number;
  onNavigate: (
    page: PageId,
    options?: { appId?: string | null; shopFamily?: ProductFamily }
  ) => void;
  onOpenCart: () => void;
  onSelectProduct?: (product: ProductItem) => void;
  onSelectArticle?: (article: NewsArticle) => void;
}

const REGION_COUNTRIES = [
  'Austria',
  'Belgium',
  'Bulgaria',
  'Canada',
  'Croatia',
  'Cyprus',
  'Czechia',
  'Denmark',
  'Estonia',
  'Finland',
  'France',
  'Germany',
  'Greece',
  'Hungary',
  'Ireland',
  'Italy',
  'Latvia',
  'Lithuania',
  'Luxembourg',
  'Malta',
  'Netherlands',
  'Poland',
  'Portugal',
  'Romania',
  'Slovakia',
  'Slovenia',
  'Spain',
  'Sweden',
  'Türkiye',
  'United Kingdom',
  'United States',
];

export function Navbar({
  currentPage,
  cartCount,
  onNavigate,
  onOpenCart,
  onSelectProduct,
  onSelectArticle,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Header right utilities matching dynadaq.com
  const [countryOpen, setCountryOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Germany');
  const [countryQuery, setCountryQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountOpen, setAccountOpen] = useState(false);

  const countryRef = useRef<HTMLDivElement | null>(null);
  const accountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (countryRef.current && !countryRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredCountries = REGION_COUNTRIES.filter((c) =>
    c.toLowerCase().includes(countryQuery.trim().toLowerCase())
  );

  const q = searchQuery.trim().toLowerCase();
  const matchedProducts = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.familyLabel.toLowerCase().includes(q)
      )
    : PRODUCTS.slice(0, 4);

  const matchedApps = q
    ? APPLICATION_AREAS.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.shortDescription.toLowerCase().includes(q)
      )
    : [];

  const matchedArticles = q
    ? NEWS_ARTICLES.filter(
        (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
      )
    : [];

  const handleNav = (
    page: PageId,
    options?: { appId?: string | null; shopFamily?: ProductFamily }
  ) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setCountryOpen(false);
    setAccountOpen(false);
    setSearchOpen(false);
    onNavigate(page, options);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-(--page-content-width) mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-1.5 sm:gap-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-lg min-[360px]:text-xl sm:text-2xl xl:text-[28px] leading-none font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f37421]"
          >
            Dyna<span className="text-[#f37421]">DAQ</span>
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:pointer-fine:flex items-center gap-5 text-[13.5px] font-medium text-neutral-700"
          >
            {/* Home + Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('home')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNav('home')}
                className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  ['home', 'about', 'quality-policy', 'certificates'].includes(currentPage)
                    ? 'text-[#111315] border-[#f37421]'
                    : 'border-transparent hover:text-[#111315] hover:border-[#f37421]'
                }`}
              >
                Home
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>
              {openDropdown === 'home' && (
                <div className="absolute left-0 top-full pt-1 w-48 z-50">
                  <div className="bg-white border border-neutral-200 rounded-xl shadow-lg py-1.5">
                    <button
                      type="button"
                      onClick={() => handleNav('home')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      Home
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('about')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      About Us
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('quality-policy')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      Quality Policy
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('certificates')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      Certificates
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Products + Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('products')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNav('products')}
                className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  ['products', 'product-vr', 'product-bps', 'product-vdl', 'specifications-vr', 'specifications-bps',
                    'specifications-vdl', 'compare-vr', 'compare-bps', 'software', 'software-requirements',
                    'software-downloads', 'software-training'].includes(
                    currentPage
                  )
                    ? 'text-[#111315] border-[#f37421]'
                    : 'border-transparent hover:text-[#111315] hover:border-[#f37421]'
                }`}
              >
                Products
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>
              {openDropdown === 'products' && (
                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                  <div className="bg-white border border-neutral-200 rounded-xl shadow-lg py-1.5">
                    <button
                      type="button"
                      onClick={() => handleNav('product-vr')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      VR - Vibration Recorder
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('product-bps')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      BPS - Basic Performance System
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('product-vdl')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      VDL - Vehicle Data Logger
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('software')}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      DynaDAQ ONE - Software
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Applications + Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('applications')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNav('applications')}
                className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentPage === 'applications'
                    ? 'text-[#111315] border-[#f37421]'
                    : 'border-transparent hover:text-[#111315] hover:border-[#f37421]'
                }`}
              >
                Applications
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>
              {openDropdown === 'applications' && (
                <div className="absolute left-0 top-full pt-1 w-72 z-50">
                  <div className="bg-white border border-neutral-200 rounded-xl shadow-lg py-1.5">
                    {APPLICATION_AREAS.map((area) => (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => handleNav('applications', { appId: area.id })}
                        className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                      >
                        {area.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('downloads')}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'downloads'
                  ? 'text-[#111315] border-[#f37421]'
                  : 'border-transparent hover:text-[#111315] hover:border-[#f37421]'
              }`}
            >
              Downloads
            </button>

            <button
              type="button"
              onClick={() => handleNav('news')}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'news'
                  ? 'text-[#111315] border-[#f37421]'
                  : 'border-transparent hover:text-[#111315] hover:border-[#f37421]'
              }`}
            >
              Articles & News
            </button>

            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'contact'
                  ? 'text-[#111315] border-[#f37421]'
                  : 'border-transparent hover:text-[#111315] hover:border-[#f37421]'
              }`}
            >
              Contact
            </button>

            {/* Shop + Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('shop')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => handleNav('shop', { shopFamily: 'all' })}
                className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentPage === 'shop'
                    ? 'text-[#111315] border-[#f37421]'
                    : 'border-transparent hover:text-[#111315] hover:border-[#f37421]'
                }`}
              >
                Shop
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>
              {openDropdown === 'shop' && (
                <div className="absolute right-0 top-full pt-1 w-60 z-50">
                  <div className="bg-white border border-neutral-200 rounded-xl shadow-lg py-1.5">
                    <button
                      type="button"
                      onClick={() => handleNav('shop', { shopFamily: 'all' })}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      All Products
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('shop', { shopFamily: 'vr' })}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      VR - Vibration Recorder
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('shop', { shopFamily: 'bps' })}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      BPS - Basic Performance System
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('shop', { shopFamily: 'vdl' })}
                      className="block w-full text-left px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#f37421] cursor-pointer"
                    >
                      VDL - Vehicle Data Logger
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Utility Actions: EUR / Country Selector, Search, Account, Cart */}
          <div className="flex items-center gap-0.5 sm:gap-2.5 shrink-0">
            {/* Country / EUR Selector */}
            <div ref={countryRef} className="sm:relative">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(false);
                  setCountryOpen((prev) => !prev);
                }}
                aria-expanded={countryOpen}
                title={`Region: ${selectedCountry} (EUR)`}
                className="inline-flex items-center gap-1 px-1 sm:px-2.5 py-1.5 rounded-lg text-[13.5px] font-medium text-neutral-700 hover:text-[#f37421] hover:bg-neutral-100/80 transition-colors cursor-pointer"
              >
                <span>EUR</span>
                {countryOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-neutral-400" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                )}
              </button>

              {countryOpen && (
                <div className="absolute right-3 sm:right-0 top-full mt-2 w-60 max-w-[calc(100vw-1.5rem)] bg-white border border-neutral-200 rounded-xl shadow-xl z-50 p-3">
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={countryQuery}
                      onChange={(e) => setCountryQuery(e.target.value)}
                      placeholder="Search"
                      aria-label="Search country or region"
                      className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-neutral-300 bg-[#FAFAFA] focus:bg-white focus:outline-none focus:border-[#f37421] text-[#111315] transition-colors"
                    />
                  </div>
                  <div className="max-h-[min(16rem,calc(100dvh-9rem))] overflow-y-auto overscroll-contain space-y-0.5">
                    {filteredCountries.length === 0 ? (
                      <div className="px-3 py-2.5 text-xs text-neutral-500">No country found</div>
                    ) : (
                      filteredCountries.map((country) => {
                        const isSelected = selectedCountry === country;
                        return (
                          <button
                            key={country}
                            type="button"
                            onClick={() => {
                              setSelectedCountry(country);
                              setCountryOpen(false);
                            }}
                            className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-[13px] rounded-lg transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#FFF7F2] text-[#f37421] font-semibold'
                                : 'text-neutral-700 hover:bg-neutral-50 hover:text-[#111315]'
                            }`}
                          >
                            <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#f37421]" />}
                            </span>
                            <span>{country}</span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Search Icon */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#111315] hover:text-[#f37421] hover:bg-neutral-100/80 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>

            {/* Account Icon + Anchored Popover */}
            <div ref={accountRef} className="sm:relative">
              <button
                type="button"
                onClick={() => {
                  setCountryOpen(false);
                  setAccountOpen((prev) => !prev);
                }}
                aria-label="Account"
                aria-expanded={accountOpen}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#111315] hover:text-[#f37421] hover:bg-neutral-100/80 transition-colors cursor-pointer"
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.8} />
              </button>

              {accountOpen && (
                <div className="absolute right-3 sm:right-0 top-full mt-2 w-72 max-w-[calc(100vw-1.5rem)] bg-white border border-neutral-200 rounded-2xl shadow-xl z-50 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold text-[#111315]">Account</h2>
                  </div>

                  <a
                    href="https://dynadaq.com/customer_authentication/login?return_to=%2F&locale=en"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setAccountOpen(false)}
                    className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors"
                  >
                    Sign in
                  </a>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <a
                      href="https://dynadaq.com/account"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setAccountOpen(false)}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-neutral-200 hover:border-[#f37421] text-xs font-semibold text-[#111315] hover:text-[#f37421] transition-colors"
                    >
                      <Package className="w-4 h-4" strokeWidth={1.8} />
                      Orders
                    </a>
                    <a
                      href="https://dynadaq.com/account/addresses"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setAccountOpen(false)}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-neutral-200 hover:border-[#f37421] text-xs font-semibold text-[#111315] hover:text-[#f37421] transition-colors"
                    >
                      <User className="w-4 h-4" strokeWidth={1.8} />
                      Profile
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Shopping Bag Cart Icon */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Cart"
              className="relative w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#111315] hover:text-[#f37421] hover:bg-neutral-100/80 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#f37421] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle Menu"
              className="lg:pointer-fine:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:pointer-fine:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2 max-h-[min(80dvh,calc(100dvh-4rem))] overflow-y-auto overscroll-contain">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="block w-full text-left py-2 text-sm font-semibold text-[#111315] cursor-pointer"
            >
              Home
            </button>
            <div className="pl-3 space-y-1 border-l border-neutral-200">
              <button
                type="button"
                onClick={() => handleNav('about')}
                className="block w-full text-left py-1 text-xs text-neutral-600"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => handleNav('quality-policy')}
                className="block w-full text-left py-1 text-xs text-neutral-600"
              >
                Quality Policy
              </button>
              <button
                type="button"
                onClick={() => handleNav('certificates')}
                className="block w-full text-left py-1 text-xs text-neutral-600"
              >
                Certificates
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('products')}
              className="block w-full text-left py-2 text-sm font-semibold text-[#111315] cursor-pointer"
            >
              Products
            </button>
            <div className="pl-3 space-y-1 border-l border-neutral-200">
              <button
                type="button"
                onClick={() => handleNav('product-vr')}
                className="block w-full text-left py-1 text-xs text-neutral-600"
              >
                VR - Vibration Recorder
              </button>
              <button
                type="button"
                onClick={() => handleNav('product-bps')}
                className="block w-full text-left py-1 text-xs text-neutral-600"
              >
                BPS - Basic Performance System
              </button>
              <button
                type="button"
                onClick={() => handleNav('product-vdl')}
                className="block w-full text-left py-1 text-xs text-neutral-600"
              >
                VDL - Vehicle Data Logger
              </button>
              <button
                type="button"
                onClick={() => handleNav('software')}
                className="block w-full text-left py-1 text-xs text-neutral-600"
              >
                DynaDAQ ONE - Software
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('applications', { appId: null })}
              className="block w-full text-left py-2 text-sm font-semibold text-[#111315] cursor-pointer"
            >
              Applications
            </button>
            <div className="pl-3 space-y-1 border-l border-neutral-200">
              {APPLICATION_AREAS.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => handleNav('applications', { appId: area.id })}
                  className="block w-full text-left py-1 text-xs text-neutral-600"
                >
                  {area.title}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleNav('downloads')}
              className="block w-full text-left py-2 text-sm font-semibold text-[#111315] cursor-pointer"
            >
              Downloads
            </button>
            <button
              type="button"
              onClick={() => handleNav('news')}
              className="block w-full text-left py-2 text-sm font-semibold text-[#111315] cursor-pointer"
            >
              Articles & News
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="block w-full text-left py-2 text-sm font-semibold text-[#111315] cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleNav('shop', { shopFamily: 'all' })}
              className="block w-full text-left py-2 text-sm font-semibold text-[#111315] cursor-pointer"
            >
              Shop
            </button>
          </div>
        )}
      </header>

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center px-4 pb-4 pt-[min(4rem,12dvh)] sm:pt-[min(6rem,12dvh)]"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="flex w-full min-w-0 max-w-2xl max-h-full flex-col bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-200">
              <Search className="w-5 h-5 text-neutral-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, DynaDAQ ONE, applications, articles..."
                className="min-w-0 flex-1 text-sm text-[#111315] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-8 h-8 shrink-0 rounded-lg inline-flex items-center justify-center text-neutral-500 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="min-h-0 overflow-y-auto overscroll-contain p-4 space-y-5">
              {/* Quick Software match */}
              {(!q || 'dynadaq one software'.includes(q)) && (
                <div>
                  <div className="text-xs font-semibold text-neutral-500 mb-2 px-2">Software</div>
                  <button
                    type="button"
                    onClick={() => handleNav('software')}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#FFF7F2] flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#111315]">
                        DynaDAQ ONE - Software
                      </div>
                      <div className="text-xs text-neutral-500">
                        Setup, live measurement, FFT analysis and export for Windows & Android
                      </div>
                    </div>
                  </button>
                </div>
              )}

              {matchedProducts.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-neutral-500 mb-2 px-2">Products</div>
                  <div className="divide-y divide-neutral-100">
                    {matchedProducts.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          if (onSelectProduct) {
                            onSelectProduct(item);
                          } else {
                            handleNav('shop', { shopFamily: item.family });
                          }
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#FFF7F2] flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#111315]">{item.name}</div>
                          <div className="text-xs text-neutral-500">{item.tagline}</div>
                        </div>
                        <span className="text-xs font-semibold text-[#f37421] tabular-nums shrink-0">
                          €{item.priceEur.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedApps.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-neutral-500 mb-2 px-2">
                    Applications
                  </div>
                  <div className="divide-y divide-neutral-100">
                    {matchedApps.map((area) => (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => handleNav('applications', { appId: area.id })}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#FFF7F2] cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-[#111315]">{area.title}</div>
                        <div className="text-xs text-neutral-500">{area.shortDescription}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedArticles.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-neutral-500 mb-2 px-2">
                    Articles & News
                  </div>
                  <div className="divide-y divide-neutral-100">
                    {matchedArticles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          if (onSelectArticle) {
                            onSelectArticle(art);
                          } else {
                            handleNav('news');
                          }
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#FFF7F2] cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-[#111315]">{art.title}</div>
                        <div className="text-xs text-neutral-500 line-clamp-1">{art.excerpt}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q &&
                !'dynadaq one software'.includes(q) &&
                matchedProducts.length === 0 &&
                matchedApps.length === 0 &&
                matchedArticles.length === 0 && (
                  <div className="py-8 text-center text-sm text-neutral-500">
                    No matching products or pages found for "{searchQuery}".
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

    </>
  );
}

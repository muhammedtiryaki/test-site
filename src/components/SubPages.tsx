import { FormEvent, useEffect, useState } from 'react';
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
import { DynaDaqOnePage } from './DynaDaqOnePage';
import { StoreBadgeButton } from './DownloadBadges';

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

  useEffect(() => {
    setShopFilter(initialShopFilter);
  }, [initialShopFilter]);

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
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
                    <SmartImage
                      src={family.image}
                      alt={family.title}
                      className="w-full h-full object-cover"
                    />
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
                    src={DYNADAQ_IMAGES.oneAnalyzeFft1}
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

  if (page === 'software') {
    return <DynaDaqOnePage onNavigate={onNavigate} />;
  }

  if (page === 'product-vr') {
    const vrModels = PRODUCTS.filter((p) => p.family === 'vr');
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Hero */}
          <div className="grid lg:grid-cols-12 gap-10 items-center border-b border-neutral-200 pb-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm text-[#f37421] font-semibold">
                Product Family
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
                VR - Vibration Recorder
              </h1>
              <p className="text-base font-medium text-[#111315]">
                Standalone Vibration Recorder with DIGITAL CAPACITIVE (DC), IEPE & IMU Options
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                DynaDAQ-VR is a compact and capable vibration data logger designed for shock,
                vibration, and environmental monitoring. Available with high-resolution DIGITAL
                CAPACITIVE (DC) (up to ±40 g) or IEPE (up to ±2,000 g) triaxial accelerometers, as
                well as integrated IMU sensing, enabling standalone recording for vibration analysis,
                modal testing, shock measurement, and inertial data acquisition.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { shopFamily: 'vr' })}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] cursor-pointer"
                >
                  Shop now
                </button>
                <a
                  href={DOWNLOAD_ITEMS.find((d) => d.id === 'vr-datasheet')?.href ?? '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg text-sm font-medium text-[#111315] border border-neutral-300 hover:border-[#f37421] inline-flex items-center gap-2"
                >
                  VR Datasheet (PDF)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-neutral-200">
                <SmartImage
                  src={DYNADAQ_IMAGES.prodVr}
                  alt="DynaDAQ VR Vibration Recorder in field"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="sm:col-span-5 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-5 flex items-center justify-center">
                <SmartImage
                  src={DYNADAQ_IMAGES.vrStudioUnit}
                  alt="DynaDAQ VR standalone hardware unit"
                  className="w-full max-w-[200px] h-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>

          {/* Features & Applications */}
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 border border-neutral-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 bg-[#FAFAFA] border-b border-neutral-200 font-display text-sm font-semibold">
                Features & Technical Specifications
              </div>
              <div className="divide-y divide-neutral-200 text-xs sm:text-sm">
                {[
                  [
                    'Triaxial Accelerometer',
                    'Digital Capacitive (20-bit) / Piezoelectric (16-bit) + IMU (Accel 14-bit, Gyro 16-bit)',
                  ],
                  ['Sample Rate', 'up to 4,000 Hz (DC), up to 20,000 Hz (Piezo), 100 Hz fixed (IMU)'],
                  ['Measurement Range', '±10–40 g (DC), up to ±2,000 g (Piezo), ±16 g (IMU)'],
                  ['Frequency Range (3 dB)', 'up to 950 Hz (DC), up to 5,000 Hz (Piezo)'],
                  ['Housing Material', 'Aluminum / Stainless Steel'],
                  ['Dimensions', '48 × 48 × 22 mm'],
                  ['Protection', 'IP20 (custom enclosures available upon request)'],
                  ['Battery Capacity', '800 mAh or 1,600 mAh'],
                  ['Storage', '16 GB or 32 GB'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-5 gap-3 px-5 py-3">
                    <span className="col-span-2 text-neutral-500 font-medium">{k}</span>
                    <span className="col-span-3 tabular-nums text-right text-[#111315]">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-neutral-200 rounded-xl p-6 bg-[#FAFAFA] space-y-4">
                <h2 className="font-display text-base font-semibold text-[#111315]">
                  Applications
                </h2>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Vibration Sensing & Recording',
                    'Shock & Impact Testing',
                    'Shipping & Transport Monitoring',
                    'Machine & Structure Health Monitoring',
                    'Environmental Testing',
                  ].map((app) => (
                    <li key={app} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#f37421] shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-neutral-200 rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 bg-[#FAFAFA] border-b border-neutral-200 font-display text-sm font-semibold">
                  Recording Modes
                </div>
                <div className="p-5 space-y-3 text-sm text-neutral-600">
                  <div className="grid grid-cols-3 gap-2 text-xs font-semibold text-neutral-600 border-b border-neutral-200 pb-2">
                    <span>Mode</span>
                    <span>Capacity / Rate</span>
                    <span className="text-right">Duration</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 tabular-nums text-xs border-b border-neutral-100 pb-2">
                    <span className="font-medium text-[#111315]">Continuous (Low Rate)</span>
                    <span>15 Hz</span>
                    <span className="text-right text-[#111315] font-semibold">Up to 100 days</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 tabular-nums text-xs border-b border-neutral-100 pb-2">
                    <span className="font-medium text-[#111315]">Continuous (800 / 1600 mAh)</span>
                    <span>Full rate</span>
                    <span className="text-right text-[#111315] font-semibold">23 h – 60 h</span>
                  </div>
                  <p className="text-xs text-neutral-500 pt-1 leading-relaxed">
                    Trigger Recording Mode pauses during inactivity and automatically resumes when
                    motion exceeds the configured g threshold.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Drawing */}
          <div className="border border-neutral-200 rounded-2xl overflow-hidden bg-white">
            <div className="px-6 py-4 bg-[#FAFAFA] border-b border-neutral-200 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-[#111315]">
                Technical Drawing & Mechanical Specifications
              </h2>
              <span className="text-xs text-neutral-500 tabular-nums">48 × 48 × 22 mm</span>
            </div>
            <div className="p-4 sm:p-6 bg-white">
              <SmartImage
                src={DYNADAQ_IMAGES.vrTechDrawing}
                alt="DynaDAQ VR technical drawing and mechanical specifications"
                className="w-full h-auto max-h-[520px] object-contain mx-auto"
              />
            </div>
          </div>

          {/* Available Models */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-sm text-[#f37421] font-semibold">
                  Order Online
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#111315] mt-1">
                  Available VR Models
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shop', { shopFamily: 'vr' })}
                className="text-sm font-semibold text-[#f37421] hover:text-[#dc6314] inline-flex items-center gap-1.5 cursor-pointer"
              >
                Open VR Shop
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vrModels.map((m) => (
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

          {/* Brand Pillars */}
          <div className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-neutral-200">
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
                className="border border-neutral-200 rounded-xl p-6 bg-[#FAFAFA] space-y-2"
              >
                <h3 className="font-display text-base font-semibold text-[#111315]">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (page === 'product-bps') {
    const bpsModels = PRODUCTS.filter((p) => p.family === 'bps' || p.family === 'vps');
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Hero */}
          <div className="grid lg:grid-cols-12 gap-10 items-center border-b border-neutral-200 pb-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm text-[#f37421] font-semibold">
                Product Family
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
                BPS - Basic Performance System
              </h1>
              <p className="text-base font-medium text-[#111315]">
                Compact 10 Hz, 25 Hz & 50 Hz GPS/GLONASS/Galileo Positioning & Speed Module
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                The BPS module is the most compact and fundamental member of the family, equipped
                with a powerful GPS/GLONASS receiver to provide highly accurate positioning data. It
                supports update rates from 10 Hz up to 50 Hz across three module options. Each
                package includes a GPS/GNSS antenna and a USB cable for effortless setup and
                operation.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { shopFamily: 'bps' })}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] cursor-pointer"
                >
                  Shop now
                </button>
                <a
                  href={DOWNLOAD_ITEMS.find((d) => d.id === 'bps-datasheet')?.href ?? '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg text-sm font-medium text-[#111315] border border-neutral-300 hover:border-[#f37421] inline-flex items-center gap-2"
                >
                  BPS Datasheet (PDF)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-neutral-200">
                <SmartImage
                  src={DYNADAQ_IMAGES.prodBps}
                  alt="DynaDAQ BPS - Basic Performance System"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="sm:col-span-5 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-5 flex items-center justify-center">
                <SmartImage
                  src={DYNADAQ_IMAGES.bpsStudioUnit}
                  alt="DynaDAQ BPS hardware module"
                  className="w-full max-w-[210px] h-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>

          {/* Features & 10 Applications */}
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-neutral-200 rounded-xl p-6 bg-[#FAFAFA] space-y-4">
                <h2 className="font-display text-base font-semibold text-[#111315]">Features</h2>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Accurate GPS/GLONASS/Galileo data logging (10 Hz / 25 Hz / 50 Hz)',
                    'Real-time distance, velocity, heading, altitude, and positioning',
                    'External GPS/GNSS antenna and USB cable included',
                    'Full integration with DynaDAQ One desktop and Android software',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#f37421] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-neutral-200 rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 bg-[#FAFAFA] border-b border-neutral-200 font-display text-sm font-semibold">
                  Shared Hardware Specifications
                </div>
                <div className="divide-y divide-neutral-200 text-xs sm:text-sm">
                  {[
                    ['Heading Accuracy', '0.3 Degrees'],
                    ['Operating Temperature', '-40 °C to +85 °C'],
                    ['Maximum Velocity', '500 m/s'],
                    ['Interface & Power', 'USB · USB Powered'],
                    ['Supported Systems', 'GPS, GLONASS, Galileo'],
                    ['Dimensions', '92.71 × 64.2 × 21.66 mm'],
                    ['Weight (without cable)', '132 g'],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-5 gap-3 px-5 py-3">
                      <span className="col-span-2 text-neutral-500">{k}</span>
                      <span className="col-span-3 tabular-nums text-right text-[#111315]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="border border-neutral-200 rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 bg-[#FAFAFA] border-b border-neutral-200 font-display text-sm font-semibold">
                  BPS-10 vs BPS-25 vs BPS-50 Comparison
                </div>
                <div className="divide-y divide-neutral-200 text-xs sm:text-sm">
                  <div className="grid grid-cols-4 gap-3 px-5 py-2.5 bg-white text-xs font-semibold text-neutral-600">
                    <span>Parameter</span>
                    <span className="text-right">BPS-10</span>
                    <span className="text-right">BPS-25</span>
                    <span className="text-right text-[#f37421]">BPS-50</span>
                  </div>
                  {[
                    ['Update Rate', '10 Hz', '25 Hz', '50 Hz'],
                    ['Velocity Accuracy (RMS)', '0.05 m/s', '0.05 m/s', '0.08 m/s'],
                    ['Horizontal Accuracy', '2.0 m', '2.0 m', '1.7 m'],
                    ['Cold Start', '26 sec.', '26 sec.', '25 sec.'],
                  ].map(([k, v1, v2, v3]) => (
                    <div key={k} className="grid grid-cols-4 gap-3 px-5 py-3 tabular-nums">
                      <span className="text-neutral-500 font-medium">{k}</span>
                      <span className="text-right text-[#111315]">{v1}</span>
                      <span className="text-right text-[#111315]">{v2}</span>
                      <span className="text-right font-semibold text-[#111315]">{v3}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-neutral-200 rounded-xl p-6 bg-[#FAFAFA] space-y-4">
                <h2 className="font-display text-base font-semibold text-[#111315]">
                  Applications
                </h2>
                <div className="grid sm:grid-cols-2 gap-2.5 text-sm text-neutral-700">
                  {[
                    'Vehicle tracking and fleet management',
                    'ADAS and autonomous driving applications',
                    'Mobile mapping and GIS data collection',
                    'Industrial asset tracking and IoT solutions',
                    'Timing and synchronization systems',
                    'UAV / Drone navigation',
                    'Sports and outdoor tracking devices',
                    'Structural health & geophysical research',
                    'Automotive & high-dynamic test measurements',
                    'Environmental Testing',
                  ].map((app) => (
                    <div key={app} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#f37421] shrink-0 mt-0.5" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Available Models */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-sm text-[#f37421] font-semibold">
                  Order Online
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#111315] mt-1">
                  Available BPS & VPS Models
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shop', { shopFamily: 'bps' })}
                className="text-sm font-semibold text-[#f37421] hover:text-[#dc6314] inline-flex items-center gap-1.5 cursor-pointer"
              >
                Open BPS / VPS Shop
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
        </div>
      </section>
    );
  }

  if (page === 'product-vdl') {
    const vdlModel = PRODUCTS.find((p) => p.id === 'vdl') ?? PRODUCTS[0];
    return (
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Hero */}
          <div className="grid lg:grid-cols-12 gap-10 items-center border-b border-neutral-200 pb-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm text-[#f37421] font-semibold">
                Product Family
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
                VDL - Vehicle Data Logger
              </h1>
              <p className="text-base font-medium text-[#111315]">
                VDL combines CAN bus data, GPS tracking, and precision accelerometer recording in
                one powerful device.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                The VDL module is a compact and advanced data logging device developed for collecting
                and recording vehicle telemetry. Featuring a 25 Hz GPS data output, two independent
                CAN / CAN FD channels, configurable CAN ID filtering, and an integrated 3-axis MEMS
                accelerometer (±8 g), it simultaneously records vehicle dynamics and bus
                communication onto removable SD card storage for offline analysis.
              </p>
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
                  View Full Specs
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-neutral-200">
                <SmartImage
                  src={DYNADAQ_IMAGES.prodVdl}
                  alt="DynaDAQ VDL - Vehicle Data Logger"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-neutral-200 bg-[#FAFAFA]">
                <SmartImage
                  src={DYNADAQ_IMAGES.vdlStudioUnit}
                  alt="DynaDAQ VDL hardware unit"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Features, Applications & Full 16-Row Spec Table */}
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 border border-neutral-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 bg-[#FAFAFA] border-b border-neutral-200 font-display text-sm font-semibold">
                VDL Technical Specifications
              </div>
              <div className="divide-y divide-neutral-200 text-xs sm:text-sm">
                {[
                  ['GPS Update Rate', '25 Hz'],
                  ['GPS Output Protocol', 'NMEA'],
                  ['CAN Channels', '2 (CAN1, CAN2)'],
                  ['Supported CAN Protocols', 'CAN 2.0 / CAN FD'],
                  ['Maximum CAN Bit Rate', '1 Mbit/s (1000 kbit/s)'],
                  ['Maximum CAN FD Data Rate', '2 Mbit/s (2000 kbit/s)'],
                  ['CAN Message Filtering', 'Configurable CAN ID Filtering'],
                  ['CAN ID Range Filtering', 'Supported'],
                  ['Accelerometer', '3-Axis MEMS (X, Y, Z)'],
                  ['Accelerometer Range', '±8 g'],
                  ['Accelerometer Resolution', '12-bit (Full Resolution Mode)'],
                  ['Accelerometer Sensitivity', '3.9 mg/LSB (Typical)'],
                  ['Data Logging', 'GPS, CAN, CAN FD, Accelerometer'],
                  ['Storage Type', 'Removable SD Card'],
                  ['Data Analysis', 'Offline Analysis via SD Card'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-5 gap-3 px-5 py-3">
                    <span className="col-span-2 text-neutral-500 font-medium">{k}</span>
                    <span className="col-span-3 tabular-nums text-right text-[#111315]">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-neutral-200 rounded-xl p-6 bg-[#FAFAFA] space-y-4">
                <h2 className="font-display text-base font-semibold text-[#111315]">Features</h2>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    '25 Hz GPS Data Output (NMEA)',
                    '2 independent CAN / CAN FD channels',
                    'CAN speeds up to 1 Mbit/s · CAN FD up to 2 Mbit/s',
                    'Configurable CAN ID & ID range filtering',
                    'Built-in 3-axis accelerometer (±8 g, 12-bit)',
                    'Simultaneous GPS, CAN/CAN FD & acceleration logging',
                    'Removable SD card storage for field campaigns',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#f37421] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-neutral-200 rounded-xl p-6 bg-[#FAFAFA] space-y-4">
                <h2 className="font-display text-base font-semibold text-[#111315]">
                  Applications
                </h2>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Automotive testing and validation',
                    'Vehicle dynamics analysis',
                    'Vehicle performance analysis',
                    'Automotive R&D applications',
                    'Field data acquisition and analysis',
                  ].map((app) => (
                    <li key={app} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#f37421] shrink-0 mt-0.5" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (page === 'applications') {
    const activeApp = selectedAppId
      ? APPLICATION_AREAS.find((a) => a.id === selectedAppId) ?? null
      : null;

    if (!activeApp) {
      return (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
                  { id: 'vps', label: 'VPS' },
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
                      className="w-full h-full object-cover"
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
                  <span className="tabular-nums text-base font-semibold text-[#111315] tabular-nums">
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
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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

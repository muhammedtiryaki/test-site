import { useState, useRef, MouseEvent, TouchEvent } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { DYNADAQ_IMAGES, DYNADAQ_ONE_DOWNLOADS, PageId } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';
import { StoreBadgeButton } from './DownloadBadges';
import { ProductPageLayout } from './ProductPageLayout';

interface DynaDaqOnePageProps {
  onNavigate: (page: PageId) => void;
}

interface LightboxState {
  src: string;
  alt: string;
  caption?: string;
}

export function DynaDaqOnePage({ onNavigate }: DynaDaqOnePageProps) {
  const [measureView, setMeasureView] = useState<'separated' | 'combined'>('separated');
  const [themeSplit, setThemeSplit] = useState(50);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const updateSliderFromClientX = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setThemeSplit(pct);
  };

  const handleSliderMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (e.buttons === 1) {
      updateSliderFromClientX(e.clientX);
    }
  };

  const handleSliderTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      updateSliderFromClientX(e.touches[0].clientX);
    }
  };

  const openZoom = (src: string, alt: string, caption?: string) => {
    setLightbox({ src, alt, caption });
  };

  return (
    <>
      <ProductPageLayout
        title="DynaDAQ One"
        subtitle="Measurement and analysis software for Windows and Android"
        onBack={() => onNavigate('products')}
        navigationLabel="DynaDAQ One page sections"
        sections={[
          ['dyna-overview', 'Overview'], ['dyna-features', 'Features'], ['dyna-setup', 'Setup'],
          ['dyna-measure', 'Measure'], ['dyna-analyze', 'Analyze'], ['dyna-export', 'Export'],
          ['dyna-appearance', 'Appearance'], ['dyna-devices', 'Compatible devices'],
          ['dyna-android', 'Android'], ['dyna-download', 'Downloads'],
        ]}
      >
        <section id="dyna-overview" tabIndex={-1} className="scroll-mt-28 space-y-5 pb-8 sm:pb-9">
          <h2 className="text-2xl font-semibold tracking-tight md:text-[28px]">Overview</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Set up compatible DynaDAQ devices over USB, monitor signals with live plots and FFT, and analyze
            recordings with filters, range statistics and spectra. Export results to CSV or MATLAB.
            DynaDAQ One also opens existing DynaDAQ VR recordings.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <StoreBadgeButton href={DYNADAQ_ONE_DOWNLOADS.windowsExe} platform="windows" eyebrow="For Windows (.exe)" label="Download Now" />
            <StoreBadgeButton href={DYNADAQ_ONE_DOWNLOADS.androidApk} platform="android" eyebrow="For Android (.apk)" label="Download APK" />
          </div>
          {/* Full-width Hero Software Screenshot */}
          <figure className="rounded-xl overflow-hidden border border-neutral-200 bg-white">
            <button
              type="button"
              onClick={() =>
                openZoom(
                  DYNADAQ_IMAGES.oneAnalyzeFft1,
                  'DynaDAQ One Analyze screen showing impact events selected with C1–C2 cursors and FFT spectrum',
                  'Analyze — A real recording taken with DynaDAQ-VR. Impact events selected with C1–C2; range statistics on the right, range FFT below.'
                )
              }
              className="group relative block w-full text-left cursor-zoom-in"
            >
              <SmartImage
                src={DYNADAQ_IMAGES.oneAnalyzeFft1}
                alt="DynaDAQ One Analysis and FFT"
                className="w-full h-auto object-contain"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                Zoom
              </span>
            </button>
            <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
              <strong className="text-[#f37421] font-semibold">Analyze —</strong> A real recording
              taken with DynaDAQ-VR. Impact events selected with C1–C2; range statistics on the
              right, range FFT below.
            </figcaption>
          </figure>

        </section>
      {/* 2. FEATURES */}
      <section id="dyna-features" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-8">
          <div>
            <p className="text-sm font-semibold text-[#f37421]">
              Features
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] mt-1">
              Every step of a measurement in one app
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Automatic device detection',
                desc: 'A device plugged into USB is found on its own; sensors and ranges are read from the device.',
              },
              {
                title: 'Several devices per session',
                desc: 'Accelerometers, VR and GNSS share one screen and record together into one file.',
              },
              {
                title: 'Live plots and meters',
                desc: 'Axes separated or combined; actual, min and max values; Freeze to hold the view.',
              },
              {
                title: 'Live and recorded FFT',
                desc: 'Measure and Analyze share one FFT setup and computation, so the live spectrum matches the recording.',
              },
              {
                title: 'Filters and range statistics',
                desc: 'RMS, mean, min, max and peak-peak over C1–C2; zero-phase Butterworth filters.',
              },
              {
                title: 'Import and export',
                desc: 'Opens VR SD card recordings; exports the selected range as CSV or MATLAB .mat.',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="bg-[#FAFAFA] border border-neutral-200 rounded-xl p-6 space-y-2"
              >
                <h3 className="font-display text-lg font-semibold text-[#111315]">
                  {feat.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 01 SETUP (5fr/7fr + 7fr/5fr — Large single screenshots) */}
      <section id="dyna-setup" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-14">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#f37421] tabular-nums">
              01. Setup
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              Device settings from the software
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              Each connected device has its own page. Changed settings are marked, sent to the
              device with Apply and reverted with Discard. Fields that are written to the device
              carry their own icon.
            </p>
          </div>

          {/* Setup Block 1: Copy (5 cols) + Big Screenshot (7 cols) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#111315]">
                Device identity and status
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                The app reads the fitted sensors from the serial number and shows settings only for
                them. The device clock is set from the computer on every connection.
              </p>
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                {[
                  ['Identity', 'Device name, serial, firmware'],
                  ['Status', 'Battery and storage usage'],
                  ['Live stream', 'Which sensor streams live (Digital or Piezo on the VR)'],
                  ['Calibration', 'Coefficients stored in the device, last calibration date'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-3 py-3">
                    <span className="col-span-4 font-semibold text-[#111315]">{k}</span>
                    <span className="col-span-8 text-neutral-600">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneSetupDevice,
                    'DynaDAQ One Setup Device',
                    'Setup · Device, example: DynaDAQ-VR (digital 40 g + piezo 200 g).'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneSetupDevice}
                  alt="DynaDAQ One Setup Device"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                <strong className="text-[#f37421] font-semibold">Setup ·</strong> Device, example:
                DynaDAQ-VR (digital 40 g + piezo 200 g).
              </figcaption>
            </figure>
          </div>

          {/* Setup Block 2: Big Screenshot (7 cols) + Copy (5 cols) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm order-2 lg:order-1">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneSetupTrigger,
                    'DynaDAQ One SD Card Recording Settings',
                    'Setup · Recording (SD card): rate per sensor, Trigger mode and threshold.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneSetupTrigger}
                  alt="DynaDAQ One SD Card Recording Settings"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                <strong className="text-[#f37421] font-semibold">Setup ·</strong> Recording (SD
                card): rate per sensor, Trigger mode and threshold.
              </figcaption>
            </figure>

            <div className="lg:col-span-5 space-y-5 order-1 lg:order-2">
              <h3 className="font-display text-2xl font-semibold text-[#111315]">
                Configure on-device recording
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                On DynaDAQ-VR you set the SD card rate per sensor and the log mode; the app warns
                you when the SD rate differs from the live stream.
              </p>
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                <div className="grid grid-cols-12 gap-3 py-3">
                  <span className="col-span-4 font-semibold text-[#111315]">Log mode</span>
                  <span className="col-span-8 text-neutral-600">
                    Standard (while on) · Trigger (above a g threshold) · Timer (set time)
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-3 py-3">
                  <span className="col-span-4 font-semibold text-[#111315]">Storage mode</span>
                  <span className="col-span-8 text-neutral-600">
                    One click opens the VR as a USB drive to copy recordings
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 02 MEASURE: Full-width Separated/Combined Switcher + FFT 5fr/7fr */}
      <section id="dyna-measure" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-14">
          <div className="space-y-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-semibold text-[#f37421] tabular-nums">
                02. Measure
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
                Live data, axis by axis or on one plot
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                Data starts flowing as soon as a device connects. Set the plot window and Y scale;
                Freeze holds the view, C1–C2 cursors select a range, Fit all shows everything.
              </p>
            </div>

            {/* Separated / Combined Switcher Tabs */}
            <div className="inline-flex border border-neutral-300 rounded-lg overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setMeasureView('separated')}
                className={`px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer border-r border-neutral-300 ${
                  measureView === 'separated'
                    ? 'bg-[#f37421] text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-50'
                }`}
              >
                Separated
              </button>
              <button
                type="button"
                onClick={() => setMeasureView('combined')}
                className={`px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  measureView === 'combined'
                    ? 'bg-[#f37421] text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-50'
                }`}
              >
                Combined
              </button>
            </div>

            {/* Full-width Measure Screenshot */}
            <figure className="rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    measureView === 'separated'
                      ? DYNADAQ_IMAGES.oneMeasureFft2
                      : DYNADAQ_IMAGES.oneMeasureCombined,
                    measureView === 'separated'
                      ? 'Measure, separated channels with live FFT'
                      : 'Combined view with live FFT',
                    measureView === 'separated'
                      ? 'Measure · Separated: each axis on its own plot and scale.'
                      : 'Measure · Combined: all axes overlaid on one plot with live FFT.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={
                    measureView === 'separated'
                      ? DYNADAQ_IMAGES.oneMeasureFft2
                      : DYNADAQ_IMAGES.oneMeasureCombined
                  }
                  alt={
                    measureView === 'separated'
                      ? 'Measure, separated channels with live FFT'
                      : 'Combined view with live FFT'
                  }
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                <strong className="text-[#f37421] font-semibold">Measure ·</strong>{' '}
                {measureView === 'separated'
                  ? 'Separated: each axis on its own plot and scale.'
                  : 'Combined: all axes overlaid on one time axis with live FFT spectrum.'}
              </figcaption>
            </figure>
          </div>

          {/* Live FFT & Recording Block (5fr / 7fr) */}
          <div className="pt-10 border-t border-neutral-200 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#111315]">Live FFT</h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  The spectrum updates while you measure and the peak frequency shows in a meter.
                  Zoom the frequency axis on the plot or change parameters directly from the
                  toolbar.
                </p>
              </div>

              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                {[
                  ['FFT Points', '1024 · 2048 · 4096 · 8192'],
                  ['Window', 'Hanning · Flat-top · Rectangular'],
                  ['Averaging', 'RMS, 4–32 blocks; overlap 0 / 50 / 66.7 / 75 %'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-3 py-3">
                    <span className="col-span-4 font-semibold text-[#111315]">{k}</span>
                    <span className="col-span-8 text-neutral-600 tabular-nums">{v}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="font-display text-2xl font-semibold text-[#111315]">Recording</h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Record writes every connected device in the session together into a single{' '}
                  <span className="font-semibold text-[#111315]">.dqrec</span> file so multi-sensor
                  runs remain time-aligned.
                </p>
              </div>
            </div>

            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneMeasureCombined,
                    'DynaDAQ One Combined View with Live FFT',
                    'Combined view with live FFT (zoomed to 0–650 Hz). Example: DynaDAQ-VR digital accelerometer.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneMeasureCombined}
                  alt="DynaDAQ One Combined View with Live FFT"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                Combined view with live FFT (zoomed to 0–650 Hz). Example: DynaDAQ-VR digital
                accelerometer.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. 03 ANALYZE (Full-size overview + 7fr/5fr Filtered & Dialog) */}
      <section id="dyna-analyze" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-14">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#f37421] tabular-nums">
              03. Analyze
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              Work through recordings range by range
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              Recordings are listed by date and searchable. Drag the plot to place C1–C2 cursors,
              inspect per-axis statistics and spectra over the selected interval, or import
              DynaDAQ-VR SD card recordings.
            </p>
          </div>

          {/* Analyze Block 1: Copy (5 cols) + Big Overview Screenshot (7 cols) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#111315]">
                Recording list and C1–C2 statistics
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Select any range between C1 and C2 to compute statistics and FFT on that exact
                slice. Import SD card folders (<span className="font-semibold text-[#111315]">.dqconf</span>)
                with one click.
              </p>
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                {[
                  ['Statistics', 'RMS, Mean, Min, Max, Peak-peak, Δt over C1–C2'],
                  ['Spectrum', 'Uses the same FFT window & averaging parameters as Measure'],
                  ['VR Import', 'Opens DynaDAQ-VR SD card folders (.dqconf) directly'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-3 py-3">
                    <span className="col-span-4 font-semibold text-[#111315]">{k}</span>
                    <span className="col-span-8 text-neutral-600">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneAnalyzeOverview,
                    'DynaDAQ One Analyze Recording List and Statistics',
                    'Analyze · Recording list and a VR recording imported from the SD card.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneAnalyzeOverview}
                  alt="DynaDAQ One Analyze Recording List and Statistics"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                <strong className="text-[#f37421] font-semibold">Analyze ·</strong> recording list
                and a VR recording imported from the SD card.
              </figcaption>
            </figure>
          </div>

          {/* Analyze Block 2: Big Filtered Screenshot (7 cols) + Filters Copy & Dialog Screenshot (5 cols) */}
          <div className="pt-8 border-t border-neutral-200 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneAnalyzeFiltered,
                    'DynaDAQ One Analyze After Band-pass Filtering',
                    'After filtering: the 1 g of gravity on Z is gone and the FFT sits in the 10–300 Hz band.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneAnalyzeFiltered}
                  alt="DynaDAQ One Analyze After Band-pass Filtering"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                After filtering: the 1 g of gravity on Z is gone and the FFT sits in the 10–300 Hz
                band. The toolbar reads “BP 10–300 Hz · no mean”.
              </figcaption>
            </figure>

            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#111315]">Filters</h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Apply 4th-order zero-phase Butterworth Low-pass, High-pass or Band-pass filters,
                with optional DC mean removal. The active filter state always stays visible in the
                toolbar.
              </p>
              <figure className="rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() =>
                    openZoom(
                      DYNADAQ_IMAGES.oneAnalyzeFilterDialog,
                      'DynaDAQ One Band-pass Filter Settings',
                      'Band-pass 10–300 Hz, mean removed.'
                    )
                  }
                  className="group relative block w-full text-left cursor-zoom-in"
                >
                  <SmartImage
                    src={DYNADAQ_IMAGES.oneAnalyzeFilterDialog}
                    alt="DynaDAQ One Band-pass Filter Settings"
                    className="w-full h-auto object-contain"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                    Zoom
                  </span>
                </button>
                <figcaption className="px-4 py-2.5 border-t border-neutral-200 bg-white text-xs text-neutral-600">
                  Band-pass 10–300 Hz, mean removed.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 04 EXPORT */}
      <section id="dyna-export" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#f37421] tabular-nums">
              04. Export
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              Take the data into the tools you use
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              The selected C1–C2 range exports to CSV or MATLAB .mat. With a filter active, the
              processed signal is exported so the file matches what is on the screen.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="min-w-0 lg:col-span-5 space-y-5">
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                {[
                  ['Format', 'CSV and MATLAB .mat (GNSS channels as CSV)'],
                  ['Signal', 'Raw or processed (Analyze filter and mean removal apply)'],
                  ['Delimiter & Decimal', 'Comma, semicolon or tab · Point or comma decimal'],
                  ['Time Column', 'Seconds from start, device/local clock, UTC, or both'],
                  ['Header & Multi-device', 'Metadata # lines + one file per device (_acc1, _acc2…)'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-3 py-3">
                    <span className="col-span-4 font-semibold text-[#111315]">{k}</span>
                    <span className="col-span-8 text-neutral-600">{v}</span>
                  </div>
                ))}
              </div>

              <pre className="rounded-xl border border-neutral-200 bg-[#FAFAFA] p-4 text-xs text-neutral-700 overflow-x-auto leading-relaxed tabular-nums">
{`# DynaDAQ One export
# source: Project_4_Part_1.dqrec (VR Acc)
# device: Accelerometer
# sample_rate_hz: 1007.871511
# rtc_start: 2026-08-26 14:00:33.183594
time_s,X_g,Y_g,Z_g
0.123032,0.265684307,0.691476583,0.6651088
0.124024,0.267451763,0.686340928,0.667189181`}
              </pre>
            </div>

            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneAnalyzeExport,
                    'DynaDAQ One CSV and MATLAB Export',
                    'Export menu: the selected range as CSV or MATLAB .mat. Example: a DynaDAQ-VR recording.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneAnalyzeExport}
                  alt="DynaDAQ One CSV and MATLAB Export"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                <strong className="text-[#f37421] font-semibold">Export menu:</strong> the selected
                range as CSV or MATLAB .mat. Example: a DynaDAQ-VR recording.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 7. APPEARANCE: Dark / Light Comparison Slider */}
      <section id="dyna-appearance" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#f37421]">
              Appearance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              Dark or light, desktop or tablet
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              Switch between dark and light themes at any time. Drag the slider below to compare
              both modes side by side on the same signal analysis view.
            </p>
          </div>

          <div
            ref={sliderRef}
            onMouseMove={handleSliderMouseMove}
            onMouseDown={(e) => updateSliderFromClientX(e.clientX)}
            onTouchMove={handleSliderTouchMove}
            onTouchStart={(e) => {
              if (e.touches.length > 0) updateSliderFromClientX(e.touches[0].clientX);
            }}
            className="relative w-full rounded-2xl overflow-hidden border border-neutral-200 bg-white shadow-sm select-none cursor-ew-resize"
          >
            {/* Base (Light Theme) */}
            <SmartImage
              src={DYNADAQ_IMAGES.oneAnalyzeFilteredLight}
              alt="DynaDAQ One Light Theme"
              className="block w-full h-auto pointer-events-none"
            />
            {/* Top clipped layer (Dark Theme) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - themeSplit}% 0 0)` }}
            >
              <SmartImage
                src={DYNADAQ_IMAGES.oneAnalyzeFiltered}
                alt="DynaDAQ One Dark Theme"
                className="block w-full h-auto"
              />
            </div>

            {/* Labels */}
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/90 text-[#111315] text-xs font-semibold border border-neutral-200 pointer-events-none">
              Dark Theme
            </span>
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/90 text-[#111315] text-xs font-semibold border border-neutral-200 pointer-events-none">
              Light Theme
            </span>

            {/* Vertical Divider & Drag Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[#f37421] pointer-events-none"
              style={{ left: `${themeSplit}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#f37421] text-white flex items-center justify-center shadow-md text-xs font-bold">
                ↔
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DEVICES: Each device gets its own dedicated 7fr/5fr layout + Full-width All Together */}
      <section id="dyna-devices" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-16">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-[#f37421]">
              Devices
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              On its own or all together
            </h2>
            <p className="text-base text-neutral-600 max-w-3xl leading-relaxed">
              Plug in USB accelerometers, a BPS GNSS receiver, or a DynaDAQ-VR alone — or connect
              them together on a USB hub into one synchronized session.
            </p>
            <div className="flex flex-wrap gap-6 pt-2 text-sm text-[#111315] font-medium tabular-nums">
              <span>
                <strong className="text-[#f37421]">Up to 4</strong> USB accelerometers
              </span>
              <span>
                <strong className="text-[#f37421]">1</strong> BPS GNSS receiver
              </span>
              <span>
                <strong className="text-[#f37421]">Up to 2</strong> DynaDAQ-VR units
              </span>
            </div>
          </div>

          {/* Device 1: USB Accelerometers */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-4 border-t border-neutral-200">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-sm font-semibold text-[#f37421]">
                USB Plug & Measure
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#111315]">
                Digital and piezo accelerometer
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Digital Capacitive (8 g / 40 g) and Piezoelectric (25–2000 g) USB accelerometers
                with calibration data stored directly inside each sensor.
              </p>
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                <div className="grid grid-cols-12 gap-3 py-3">
                  <span className="col-span-4 font-semibold text-[#111315]">Detection</span>
                  <span className="col-span-8 text-neutral-600">
                    Sensor type, range and calibration read automatically over USB
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-3 py-3">
                  <span className="col-span-4 font-semibold text-[#111315]">Multi-sensor</span>
                  <span className="col-span-8 text-neutral-600">
                    Up to 4 USB accelerometers streaming simultaneously
                  </span>
                </div>
              </div>
            </div>

            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneAccMeasure,
                    'DynaDAQ One Piezo Accelerometer Measurement',
                    'One piezo accelerometer: road vibration in a vehicle and a pothole impact.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneAccMeasure}
                  alt="DynaDAQ One Piezo Accelerometer Measurement"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                One piezo accelerometer: road vibration in a vehicle and a pothole impact.
              </figcaption>
            </figure>
          </div>

          {/* Device 2: BPS GNSS */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-10 border-t border-neutral-200">
            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm order-2 lg:order-1">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneBpsMeasure,
                    'DynaDAQ One BPS GNSS Measurement',
                    'BPS only: map, position, speed, heading, altitude and distance.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneBpsMeasure}
                  alt="DynaDAQ One BPS GNSS Measurement"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                BPS only: map, position, speed, heading, altitude and distance.
              </figcaption>
            </figure>

            <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
              <span className="inline-block text-sm font-semibold text-[#f37421]">
                GNSS Receiver
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#111315]">BPS</h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                The BPS GNSS receiver gives position, speed, heading and altitude. Measure follows
                the vehicle live on the map; Analyze replays the recorded track on the map.
              </p>
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                {[
                  ['Measure', 'Map, fix and satellites, speed, heading, altitude, resettable distance'],
                  ['Analyze', 'Track and playback on the map; max speed, moving average, distance'],
                  ['Export', 'GNSS channels to CSV with a selectable coordinate format'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-3 py-3">
                    <span className="col-span-4 font-semibold text-[#111315]">{k}</span>
                    <span className="col-span-8 text-neutral-600">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Device 3: DynaDAQ-VR */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-10 border-t border-neutral-200">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-sm font-semibold text-[#f37421]">
                USB & SD Card
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#111315]">DynaDAQ-VR</h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Vibration recorder with digital and piezo accelerometers depending on the model.
                Watch it live over USB; it records to its SD card when running without a computer.
                The Setup, Measure and Analyze examples on this page were taken with a VR.
              </p>
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
                {[
                  ['USB', 'Live stream, Digital or Piezo'],
                  ['SD', 'Standard · Trigger · Timer logging, copy via Storage mode, import into Analyze'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-3 py-3">
                    <span className="col-span-4 font-semibold text-[#111315]">{k}</span>
                    <span className="col-span-8 text-neutral-600">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <figure className="lg:col-span-7 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneMeasureFft2,
                    'DynaDAQ-VR Digital Accelerometer with Live FFT',
                    'VR only: digital accelerometer with live FFT.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneMeasureFft2}
                  alt="DynaDAQ-VR Digital Accelerometer with Live FFT"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                VR only: digital accelerometer with live FFT.
              </figcaption>
            </figure>
          </div>

          {/* All Together (IN SYNC) Full-Width Highlighted Container */}
          <div className="rounded-2xl border border-[#f37421] bg-white p-6 sm:p-8 space-y-5">
            <span className="inline-block text-sm font-semibold text-[#f37421]">
              Synchronized Session
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#111315]">
              All together
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed">
              Accelerometers, VR and BPS stream on one screen and one time axis. Cursor, C1–C2
              selection and zoom apply to every device at once. One Record writes all of them into
              one <span className="font-semibold text-[#111315]">.dqrec</span> file, so Analyze
              shows vibration next to the speed and map position of the same moment.
            </p>
            <figure className="rounded-xl overflow-hidden border border-neutral-200 bg-white">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneAllMeasure,
                    'DynaDAQ One Accelerometer VR and BPS synchronized measurement',
                    'Accelerometer + VR + BPS: vibration, speed, heading, altitude and map at the same moment.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneAllMeasure}
                  alt="DynaDAQ One Accelerometer VR and BPS synchronized measurement"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                  Zoom
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
                Accelerometer + VR + BPS: vibration, speed, heading, altitude and map at the same
                moment.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 9. ANDROID FIELD SECTION */}
      <section id="dyna-android" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-semibold text-[#f37421]">
              Android Field Testing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315]">
              In the field with a phone or tablet
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              The DynaDAQ One Android app uses the same Setup › Measure › Analyze flow as the
              desktop. Devices connect to the phone or tablet over USB OTG, and measuring,
              recording and analysis work without a computer.
            </p>
            <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-sm">
              {[
                ['Interface', 'Phone & tablet layout with bottom tabs and pinch-to-zoom'],
                ['Format', 'Same .dqrec recording format as Windows desktop'],
                ['Offline', 'Statistics, FFT, filters and export work offline; map tiles cache on demand'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-12 gap-3 py-3">
                  <span className="col-span-4 font-semibold text-[#111315]">{k}</span>
                  <span className="col-span-8 text-neutral-600">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            <figure className="rounded-2xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneAndroidAnalyze,
                    'DynaDAQ One Android Analyze',
                    'Tablet · Analyze: 2 accelerometers + BPS drive.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneAndroidAnalyze}
                  alt="DynaDAQ One Android Analyze"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs text-neutral-600">
                Tablet · Analyze: 2 accelerometers + BPS drive.
              </figcaption>
            </figure>

            <figure className="rounded-2xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() =>
                  openZoom(
                    DYNADAQ_IMAGES.oneAndroidMap,
                    'DynaDAQ One Android Map',
                    'Tablet · The same recording’s track on the map.'
                  )
                }
                className="group relative block w-full text-left cursor-zoom-in"
              >
                <SmartImage
                  src={DYNADAQ_IMAGES.oneAndroidMap}
                  alt="DynaDAQ One Android Map"
                  className="w-full h-auto object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/90 text-[#111315] text-xs font-medium border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f37421]" />
                </span>
              </button>
              <figcaption className="px-4 py-3 border-t border-neutral-200 bg-white text-xs text-neutral-600">
                Tablet · The same recording’s track on the map.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 10. SYSTEM REQUIREMENTS & DOWNLOAD */}
      <section id="dyna-download" tabIndex={-1} className="scroll-mt-28 border-t border-neutral-200 py-8 sm:py-9">
        <div className="min-w-0 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
            <div>
              <p className="text-sm font-semibold text-[#f37421]">
                Download
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111315] mt-1">
                Windows or Android
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-2">
                Runs on the office PC and on a tablet in the field.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('downloads')}
              className="text-sm font-semibold text-[#f37421] hover:text-[#dc6314] inline-flex items-center gap-1.5 cursor-pointer"
            >
              View All Manuals & Datasheets
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Windows Card */}
            <div className="bg-[#FAFAFA] border border-neutral-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#111315]">Windows</h3>
                    <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">.exe · ~30 MB</p>
                  </div>
                  <StoreBadgeButton
                    href={DYNADAQ_ONE_DOWNLOADS.windowsExe}
                    platform="windows"
                    eyebrow="For Windows"
                    label="Download Now"
                  />
                </div>

                <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-xs sm:text-sm">
                  <div className="grid grid-cols-5 gap-3 py-2.5 text-xs font-semibold">
                    <span className="col-span-1 text-neutral-400">Spec</span>
                    <span className="col-span-2 text-neutral-500">Minimum</span>
                    <span className="col-span-2 text-[#f37421]">Recommended</span>
                  </div>
                  {[
                    ['OS', 'Windows 10 64-bit', 'Windows 11 64-bit'],
                    ['CPU', 'Dual-core x64', 'Intel Core i5 / AMD Ryzen 5'],
                    ['RAM', '4 GB', '8 GB'],
                    ['Storage', '500 MB free', 'SSD, 10 GB+ for recordings'],
                    ['Display', '1366 × 768', '1920 × 1080'],
                    ['USB', 'USB 2.0 port', 'One port per device or hub'],
                  ].map(([k, min, rec]) => (
                    <div key={k} className="grid grid-cols-5 gap-3 py-2.5">
                      <span className="col-span-1 text-neutral-500 font-medium">{k}</span>
                      <span className="col-span-2 text-neutral-700 tabular-nums">{min}</span>
                      <span className="col-span-2 text-[#111315] font-medium tabular-nums">
                        {rec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-neutral-500 leading-relaxed pt-2 border-t border-neutral-200">
                Setup needs administrator rights; the required Microsoft Visual C++ runtime is
                bundled and installs offline. Updates are checked from inside the app.
              </p>
            </div>

            {/* Android Card */}
            <div className="bg-[#FAFAFA] border border-neutral-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#111315]">Android</h3>
                    <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">.apk · ~68 MB</p>
                  </div>
                  <StoreBadgeButton
                    href={DYNADAQ_ONE_DOWNLOADS.androidApk}
                    platform="android"
                    eyebrow="For Android"
                    label="Download APK"
                  />
                </div>

                <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-xs sm:text-sm">
                  <div className="grid grid-cols-5 gap-3 py-2.5 text-xs font-semibold">
                    <span className="col-span-1 text-neutral-400">Spec</span>
                    <span className="col-span-2 text-neutral-500">Minimum</span>
                    <span className="col-span-2 text-[#f37421]">Recommended</span>
                  </div>
                  {[
                    ['Version', 'Android 7.0', 'Android 11 or later'],
                    ['CPU', 'Quad-core ARM', 'Octa-core, 64-bit'],
                    ['RAM', '3 GB', '6 GB'],
                    ['Storage', '300 MB free', '4 GB+ for recordings'],
                    ['Display', 'Phone', '8-inch or larger tablet'],
                    ['USB', 'USB OTG support', 'USB-C OTG + hub'],
                  ].map(([k, min, rec]) => (
                    <div key={k} className="grid grid-cols-5 gap-3 py-2.5">
                      <span className="col-span-1 text-neutral-500 font-medium">{k}</span>
                      <span className="col-span-2 text-neutral-700 tabular-nums">{min}</span>
                      <span className="col-span-2 text-[#111315] font-medium tabular-nums">
                        {rec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-neutral-500 leading-relaxed pt-2 border-t border-neutral-200">
                Connecting devices needs USB host (OTG) support and an OTG cable. Internet is only
                needed for the map; measuring, recording, analysis and export work offline. (1 hr at
                1 kHz is ~45 MB, at 4 kHz ~180 MB.)
              </p>
            </div>
          </div>
        </div>
      </section>

      </ProductPageLayout>
      {/* Lightbox Modal for full-size screenshot inspection */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative flex max-h-full max-w-[1280px] w-full flex-col bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close enlarged screenshot"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#f37421] hover:bg-[#dc6314] text-white flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="min-h-0 bg-neutral-50 overflow-auto overscroll-contain">
              <SmartImage
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full h-auto object-contain"
              />
            </div>
            {lightbox.caption && (
              <div className="shrink-0 px-5 py-3 border-t border-neutral-200 bg-white text-sm text-neutral-700">
                {lightbox.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

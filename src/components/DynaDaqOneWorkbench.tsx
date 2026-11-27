import { ArrowRight } from 'lucide-react';
import { DYNADAQ_IMAGES, DYNADAQ_ONE_DOWNLOADS, PageId } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';
import { StoreBadgeButton } from './DownloadBadges';

interface DynaDaqOneSectionProps {
  onNavigate: (page: PageId) => void;
}

export function DynaDaqOneWorkbench({ onNavigate }: DynaDaqOneSectionProps) {
  const steps = [
    { num: '01.', title: 'Setup', desc: 'Device detection, settings, calibration' },
    { num: '02.', title: 'Measure', desc: 'Live plots, meters, live FFT, recording' },
    { num: '03.', title: 'Analyze', desc: 'Statistics, FFT, filters, import' },
    { num: '04.', title: 'Export', desc: 'CSV and MATLAB, configurable format' },
  ];

  return (
    <section
      id="software"
      className="py-20 lg:py-24 bg-[#F7F7F8] text-[#111315] border-b border-neutral-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-[#f37421]">
              Software: DynaDAQ One
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] text-balance">
              DynaDAQ One | From setup to analysis in one application
            </h2>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              DynaDAQ One works with DynaDAQ’s Vibration Recorders (VR), Digital Accelerometers,
              Piezoelectric Accelerometers, BPS modules, and VDL devices. It brings device setup,
              live monitoring, recording, and analysis together for field and laboratory testing.
            </p>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Plug in a compatible USB device and DynaDAQ One automatically detects it. The
              easy-to-use interface guides you from setup to your first measurement: configure the
              device, check live signals, and start recording when you’re ready.
            </p>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Review acceleration over time, zoom in on an impact, and use FFT to identify dominant
              vibration frequencies. For recordings that include GNSS data, view speed and heading
              alongside the route map. Export the measurement interval you need for reporting,
              sharing with your team, or further analysis.
            </p>
            <p className="text-xs font-semibold text-neutral-500">
              DynaDAQ One is available for Windows PCs and Android phones and tablets.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {steps.map((step) => (
                <div
                  key={step.num}
                  className="bg-white border border-neutral-200 rounded-lg p-3.5"
                >
                  <div className="text-xs font-semibold text-[#f37421]">
                    {step.num} {step.title}
                  </div>
                  <div className="text-xs text-neutral-600 mt-1">{step.desc}</div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <StoreBadgeButton
                href={DYNADAQ_ONE_DOWNLOADS.windowsExe}
                platform="windows"
                eyebrow="For Windows"
                label="Download Now"
              />
              <StoreBadgeButton
                href={DYNADAQ_ONE_DOWNLOADS.androidApk}
                platform="android"
                eyebrow="Get It For"
                label="Android App"
              />
              <button
                type="button"
                onClick={() => onNavigate('software')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-[#f37421] hover:bg-[#dc6314] transition-colors cursor-pointer"
              >
                DynaDAQ ONE
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-white">
              <SmartImage
                src={DYNADAQ_IMAGES.softwareDesk}
                alt="DynaDAQ One running on Android with DynaLabs hardware on studio desk"
                className="w-full aspect-[4/3] object-cover max-h-[560px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

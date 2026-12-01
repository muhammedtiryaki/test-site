import { ArrowRight } from 'lucide-react';
import { DYNADAQ_IMAGES, DYNADAQ_ONE_DOWNLOADS, PageId } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';
import { StoreBadgeButton } from './DownloadBadges';

interface DynaDaqOneSectionProps {
  onNavigate: (page: PageId) => void;
}

export function DynaDaqOneWorkbench({ onNavigate }: DynaDaqOneSectionProps) {
  return (
    <section
      id="software"
      className="py-20 lg:py-24 bg-[#F7F7F8] text-[#111315] border-b border-neutral-200"
    >
      <div className="max-w-(--page-content-width) mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="max-w-3xl space-y-5 lg:col-span-6">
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
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold text-[#111315] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f37421] cursor-pointer"
              >
                Explore DynaDAQ One
                <ArrowRight className="h-4 w-4 text-[#f37421]" aria-hidden="true" />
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

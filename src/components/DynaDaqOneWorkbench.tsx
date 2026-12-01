import { ArrowRight } from 'lucide-react';
import { DYNADAQ_IMAGES, DYNADAQ_ONE_DOWNLOADS, type PageId } from '../data/dynadaqData';
import { StoreBadgeButton } from './DownloadBadges';
import { SmartImage } from './SmartImage';

interface DynaDaqOneSectionProps {
  onNavigate: (page: PageId) => void;
}

export function DynaDaqOneWorkbench({ onNavigate }: DynaDaqOneSectionProps) {
  return (
    <section id="software" aria-labelledby="home-software-title" className="border-b border-neutral-200 bg-white py-12 text-[#111315] sm:py-16 lg:py-24">
      <div className="mx-auto grid max-w-page items-center gap-8 px-4 sm:px-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16 lg:px-8 xl:gap-20">
        <div className="relative isolate aspect-[1.44] w-full min-w-0 sm:aspect-[1.58]">
          <SmartImage
            src={DYNADAQ_IMAGES.oneAnalyzeFft}
            alt="DynaDAQ One on Windows showing three acceleration traces, FFT and recording statistics"
            width={1582}
            height={991}
            loading="lazy"
            className="absolute top-0 left-0 w-[75%] rounded-md border border-neutral-200 bg-[#F7F7F8] shadow-xs sm:rounded-lg"
          />
          <SmartImage
            src={DYNADAQ_IMAGES.softwareDesk}
            alt="Android phone displaying live DynaDAQ One measurements from a connected accelerometer"
            width={1128}
            height={1086}
            loading="lazy"
            className="absolute right-0 bottom-0 aspect-[1.23] w-[61%] rounded-lg border border-neutral-200 bg-[#F7F7F8] object-cover sm:rounded-xl"
          />
          <SmartImage
            src={DYNADAQ_IMAGES.oneTabletAnalysis}
            alt="DynaDAQ One tablet view showing the selected measurement interval and statistics"
            width={800}
            height={1300}
            loading="lazy"
            className="absolute bottom-[3%] left-[7%] w-[22%] rounded-md border border-neutral-300 bg-white shadow-sm sm:rounded-lg"
          />
        </div>

        <div className="max-w-[34rem]">
          <p className="text-sm font-semibold text-[#f37421]">DynaDAQ One</p>
          <h2 id="home-software-title" className="mt-2 text-3xl leading-tight font-semibold tracking-tight lg:text-4xl xl:text-5xl">
            From device setup to data analysis
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-600 lg:mt-6 lg:text-base">
            <p>Connect a compatible DynaDAQ device over USB to configure it, monitor live signals and record data. Use DynaDAQ One on Windows PCs, Android tablets and phones.</p>
            <p>Review time traces and FFT, check the route for recordings with GNSS data, and export the interval you need for further analysis.</p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('software')}
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-[#f37421] hover:bg-[#FFF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f37421]"
          >
            Explore DynaDAQ One
            <ArrowRight className="size-4 text-[#f37421]" aria-hidden="true" />
          </button>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <StoreBadgeButton href={DYNADAQ_ONE_DOWNLOADS.windowsExe} platform="windows" eyebrow="For Windows" label="Download Now" />
            <StoreBadgeButton href={DYNADAQ_ONE_DOWNLOADS.androidApk} platform="android" eyebrow="For Android" label="Download APK" />
          </div>
        </div>
      </div>
    </section>
  );
}

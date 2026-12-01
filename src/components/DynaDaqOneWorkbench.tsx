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
        <figure className="relative isolate w-full pb-[9%] pl-[17%] sm:pb-[11%] sm:pl-[19%]">
          <SmartImage
            src={DYNADAQ_IMAGES.oneAppIcon}
            alt=""
            width={500}
            height={500}
            loading="lazy"
            className="pointer-events-none absolute bottom-0 left-0 w-[27%] opacity-65 sm:w-[33%]"
          />
          <SmartImage
            src={DYNADAQ_IMAGES.oneWorkbenchDevices}
            alt="DynaDAQ One analysis screens on a laptop, tablet and phone"
            width={1536}
            height={1024}
            loading="lazy"
            className="relative w-full rounded-xl border border-neutral-200 sm:rounded-2xl"
          />
        </figure>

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

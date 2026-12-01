import { ArrowRight } from 'lucide-react';
import { DYNADAQ_IMAGES, DYNADAQ_ONE_DOWNLOADS, type PageId } from '../data/dynadaqData';
import { StoreBadgeButton } from './DownloadBadges';
import { SmartImage } from './SmartImage';

interface DynaDaqOneSectionProps {
  onNavigate: (page: PageId) => void;
}

const workbenchScreens = [
  { src: DYNADAQ_IMAGES.oneAnalyzeFilteredDark, position: 'left-[9.64%] top-[20.61%] h-[41.02%] w-[40.36%] bg-[#171719]' },
  { src: DYNADAQ_IMAGES.oneAndroidAnalyze, position: 'left-[56.25%] top-[13.18%] h-[47.66%] w-[18.55%] rounded-[1.4%] bg-white invert-[.91] hue-rotate-180' },
  { src: DYNADAQ_IMAGES.oneAndroidFft, position: 'left-[80.6%] top-[26.56%] h-[35.74%] w-[11.65%] rounded-[6%] bg-white invert-[.91] hue-rotate-180' },
];

const workbenchProducts = [
  { src: DYNADAQ_IMAGES.prodVr, position: 'bottom-[7.6%] left-[25%] h-[15.2%]' },
  { src: DYNADAQ_IMAGES.prodBps, position: 'bottom-[3.4%] left-[36.7%] h-[22.7%]' },
  { src: DYNADAQ_IMAGES.prodVdl, position: 'bottom-[3.4%] left-[48.4%] h-[22.7%]' },
];

export function DynaDaqOneWorkbench({ onNavigate }: DynaDaqOneSectionProps) {
  return (
    <section id="software" aria-labelledby="home-software-title" className="border-b border-neutral-200 bg-white py-12 text-[#111315] sm:py-16 lg:py-24">
      <div className="mx-auto grid max-w-page items-center gap-8 px-4 sm:px-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16 lg:px-8 xl:gap-20">
        <figure className="relative isolate aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#F7F7F8] ring-1 ring-neutral-200 sm:rounded-2xl">
          <SmartImage
            src={DYNADAQ_IMAGES.oneWorkbenchDevices}
            alt="DynaDAQ One on a laptop, tablet and phone. VR, BPS and VDL are on the desk beside the digital accelerometer connected to the phone."
            width={1536}
            height={1024}
            loading="lazy"
            className="absolute inset-0 size-full object-contain"
          />
          {workbenchScreens.map(({ src, position }) => (
            <SmartImage key={src} src={src} alt="" loading="lazy" className={`absolute object-contain ${position}`} />
          ))}
          {workbenchProducts.map(({ src, position }) => (
            <SmartImage key={src} src={src} alt="" loading="lazy"
              className={`absolute w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.25)] ${position}`} />
          ))}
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

import { DYNADAQ_IMAGES } from '../data/dynadaqData';
import { DemoVideo } from './DemoVideo';

// Button and menu names match the app (v26.11.6).
const LESSONS: ReadonlyArray<{ title: string; steps: readonly string[] }> = [
  {
    title: 'Connect a device',
    steps: [
      'Plug the device into a USB port. On Android, use an OTG cable.',
      'Open Setup. The device appears in the list on its own.',
      'Change the settings you need, then select Apply.',
    ],
  },
  {
    title: 'Measure and record',
    steps: [
      'Open Measure. Live data starts when the device connects.',
      'To see the spectrum, open Properties and turn on FFT.',
      'Select Record to start and Stop rec to finish.',
    ],
  },
  {
    title: 'Analyze a range',
    steps: [
      'Open Analyze and choose a recording from Recordings.',
      'Drag across the plot to place C1 and C2. The statistics update.',
      'Select FFT, turn on Show FFT, then select Apply.',
    ],
  },
  {
    title: 'Export the data',
    steps: [
      'Select the range you need with C1 and C2.',
      'Select Export.',
      'Choose CSV or MATLAB .mat.',
    ],
  },
  {
    title: 'Copy recordings from a DynaDAQ-VR',
    steps: [
      'Connect the VR over USB and open its page in Setup.',
      'Select Storage mode. The app switches to Analyze.',
      'Choose a recording from the VR to import it.',
    ],
  },
];

export function DynaDaqOneTraining() {
  return (
    <div className="space-y-10">
      <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {LESSONS.map((lesson) => (
          <li key={lesson.title} className="border-t border-neutral-200 pt-5">
            <h3 className="font-display text-lg font-semibold text-[#111315]">{lesson.title}</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-neutral-600 marker:font-semibold marker:text-[#f37421]">
              {lesson.steps.map((step) => (
                <li key={step} className="pl-1">
                  {step}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>

      <div className="space-y-5 border-t border-neutral-200 pt-8">
        <div className="max-w-3xl space-y-2">
          <h3 className="font-display text-lg font-semibold text-[#111315]">Filter a signal</h3>
          <p className="text-sm leading-relaxed text-neutral-600">
            In Analyze, select Filter and choose Band-pass. Enter 10 and 300 Hz, turn on Remove mean,
            then select Apply. Statistics, FFT and export now use the filtered signal.
          </p>
        </div>
        <DemoVideo
          manual
          title="Filter a signal in Analyze"
          desktop={{
            src: DYNADAQ_IMAGES.oneFilterVideo,
            poster: DYNADAQ_IMAGES.oneAnalyzeFiltered,
            width: 1582,
            height: 990,
          }}
          mobile={{
            src: DYNADAQ_IMAGES.oneFilterTabletVideo,
            poster: DYNADAQ_IMAGES.oneAndroidFiltered,
            width: 800,
            height: 1300,
          }}
          caption="Band-pass 10–300 Hz with the mean removed. DynaDAQ-VR recording."
          mobileCaption="Android tablet: band-pass 10–300 Hz, mean removed. DynaDAQ-VR recording."
        />
      </div>
    </div>
  );
}

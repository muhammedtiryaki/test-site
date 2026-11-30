import durations from './trainingDurations.json';

export type Platform = 'windows' | 'android';

export interface LessonGuide {
  steps: readonly string[];
  /** Clip length in seconds. */
  seconds: number;
  video: string;
  poster: string;
}

export interface Lesson {
  id: string;
  section: string;
  title: string;
  goal: string;
  /** Only platforms whose steps were tried in the app are listed. */
  guides: Partial<Record<Platform, LessonGuide>>;
  /** Shown below the video: where the data comes from. */
  source: string;
  /** Always visible. */
  warning?: string;
  notes?: ReadonlyArray<{ question: string; answer: string }>;
}

export const PLATFORM_LABELS: Record<Platform, string> = { windows: 'Windows', android: 'Android' };

/** Size of every clip, including the caption strip below the picture. */
export const CLIP_SIZE: Record<Platform, { width: number; height: number }> = {
  windows: { width: 1582, height: 1080 },
  android: { width: 800, height: 1420 },
};

/** The app version the clips and steps were made with. */
export const TRAINING_VERSION = '26.11.6';

export const TRAINING_SECTIONS = ['Getting started', 'Measure', 'Analyze', 'Export'] as const;

const media = (file: string) => `${import.meta.env.BASE_URL}dynadaq/training/${file}`;

function guide(platform: Platform, clip: string, steps: readonly string[]): LessonGuide {
  const name = `${platform}-${clip}`;
  return {
    steps,
    seconds: (durations as Record<string, number>)[name],
    video: media(`${name}.mp4`),
    poster: media(`${name}.webp`),
  };
}

const VR_RECORDING = 'DynaDAQ-VR recording.';
const REPLACE_WARNING =
  'Exporting the same range again replaces the earlier file without asking, even if you chose different channels. To keep both, rename the first file before you export again.';

export const LESSONS: readonly Lesson[] = [
  {
    id: 'program-tour',
    section: 'Getting started',
    title: 'Program tour',
    goal: 'Find your way around Setup, Measure and Analyze.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'tour', [
        'Open Setup to choose the theme, time zone and recordings folder.',
        'Open Measure to see live signals when a device is connected.',
        'Open Analyze to see your recordings.',
        'Click a recording to open its plots and statistics.',
      ]),
      android: guide('android', 'tour', [
        'Tap Setup to choose the theme, time zone and recordings folder.',
        'Tap Measure to see live signals when a device is connected.',
        'Tap Analyze to see your recordings.',
        'Tap a recording to open its plots and statistics.',
      ]),
    },
  },
  {
    id: 'record-data',
    section: 'Measure',
    title: 'Record data',
    goal: 'Save a live signal and open the recording.',
    source: 'Simulated device with a replayed recording.',
    guides: {
      windows: guide('windows', 'record', [
        'Open Measure and check the live signal.',
        'Click Record to start.',
        'Click Stop rec to finish.',
        'Open Analyze and click the new recording at the top of the list.',
      ]),
    },
  },
  {
    id: 'analyze-range',
    section: 'Analyze',
    title: 'Analyze a range',
    goal: 'Get the statistics and the FFT of one part of a recording.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'range', [
        'Open a recording in Analyze.',
        'Drag across the plot to set C1 and C2. The statistics change.',
        'Click FFT and turn on Show FFT.',
        'Click Apply to see the FFT of the range.',
        'Click Y Axis and Z Axis above the FFT to add them.',
      ]),
      android: guide('android', 'range', [
        'Open a recording in Analyze.',
        'Drag across the plot with one finger to set C1 and C2. The statistics change.',
        'Tap the FFT icon and turn on Show FFT.',
        'Tap Apply. On the tablet shown here, the FFT opens in its own tab.',
        'Tap Y Axis and Z Axis above the FFT to add them.',
      ]),
    },
    notes: [
      {
        question: 'What if I do not select a range?',
        answer: 'Statistics, FFT and export use the part of the recording you see on the plot.',
      },
    ],
  },
  {
    id: 'hide-channels',
    section: 'Analyze',
    title: 'Show or hide channels',
    goal: 'Hide the axes you do not need and bring them back.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'channels', [
        'Open a recording and find X, Y and Z in Statistics.',
        'Click X to hide its plot and statistics.',
        'Click X again to show it.',
      ]),
      android: guide('android', 'channels', [
        'Open a recording and find X, Y and Z in Statistics.',
        'Tap X to hide its plot and statistics.',
        'Tap X again to show it.',
      ]),
    },
    notes: [
      {
        question: 'Does hiding X change the recording?',
        answer: 'No. Hiding an axis only changes what you see.',
      },
      {
        question: 'Does hiding X remove it from the FFT?',
        answer: 'No. The FFT has its own X, Y and Z buttons.',
      },
      {
        question: 'Is a hidden axis exported?',
        answer:
          'Yes, unless Only visible channels is on in Properties. See the lesson “Choose what to export”.',
      },
    ],
  },
  {
    id: 'filter-signal',
    section: 'Analyze',
    title: 'Filter a signal',
    goal: 'Keep 10–300 Hz and remove the mean.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'filter', [
        'Open a recording and click Filter.',
        'Open the list and choose Band-pass.',
        'Enter 10 as the lower cutoff and 300 as the upper cutoff.',
        'Turn on Remove mean (DC offset).',
        'Click Apply. The toolbar shows the active filter.',
      ]),
      android: guide('android', 'filter', [
        'Open a recording and tap the filter icon.',
        'Open the list and choose Band-pass.',
        'Enter 10 as the lower cutoff and 300 as the upper cutoff.',
        'Turn on Remove mean (DC offset).',
        'Tap Apply. The toolbar shows the active filter.',
      ]),
    },
    notes: [
      {
        question: 'What uses the filtered signal?',
        answer: 'Statistics, FFT and export all use it while the filter is on.',
      },
      {
        question: 'Can a filter change the peak of an impact?',
        answer:
          'Yes. In this example the highest Z value drops after filtering. Turn the filter off to read the unfiltered peak.',
      },
    ],
  },
  {
    id: 'export-range',
    section: 'Export',
    title: 'Export a range',
    goal: 'Save one part of a recording as a CSV file.',
    source: VR_RECORDING,
    warning: REPLACE_WARNING,
    guides: {
      windows: guide('windows', 'export', [
        'Open a recording and drag across the plot to select a range.',
        'Click Export.',
        'Choose CSV (C1–C2).',
        'Read the message to see where the file was saved.',
      ]),
      android: guide('android', 'export', [
        'Open a recording and drag across the plot to select a range.',
        'Tap the export icon.',
        'Choose CSV (C1–C2).',
        'Read the message to see where the file was saved.',
      ]),
    },
    notes: [
      {
        question: 'Where is the file saved?',
        answer:
          'In the same folder as the recording. If you export part of a recording, its start and end times are added to the file name.',
      },
    ],
  },
  {
    id: 'choose-export',
    section: 'Export',
    title: 'Choose what to export',
    goal: 'Export only Y and Z.',
    source: VR_RECORDING,
    warning: REPLACE_WARNING,
    guides: {
      windows: guide('windows', 'export-channels', [
        'Open a recording and select a range.',
        'Click X in Statistics to hide it.',
        'Open Properties.',
        'Under Export, turn on Only visible channels.',
        'Click Export and choose CSV (C1–C2).',
      ]),
      android: guide('android', 'export-channels', [
        'Open a recording and select a range.',
        'Tap X in Statistics to hide it.',
        'Tap the Properties icon and scroll down to the Export options.',
        'Turn on Only visible channels.',
        'Tap the export icon and choose CSV (C1–C2).',
      ]),
    },
    notes: [
      {
        question: 'Which columns are in the file?',
        answer: 'Time, Y and Z. The time column is always written.',
      },
      {
        question: 'Does Only visible channels stay on?',
        answer: 'Yes. It applies to all recordings until you turn it off.',
      },
    ],
  },
];

export const lessonsFor = (platform: Platform) => LESSONS.filter((lesson) => lesson.guides[platform]);

export const lessonHash = (platform: Platform, id: string) => `#training-${platform}-${id}`;

/** Reads #training-<id> and #training-<platform>-<id>; null means the lesson list. */
export function parseLessonHash(hash: string): { lesson: Lesson; platform: Platform | null } | null {
  const match = /^#training-(?:(windows|android)-)?(.+)$/.exec(hash);
  const lesson = match && LESSONS.find((item) => item.id === match[2]);
  return match && lesson ? { lesson, platform: (match[1] as Platform | undefined) ?? null } : null;
}

export const formatSeconds = (seconds: number) => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

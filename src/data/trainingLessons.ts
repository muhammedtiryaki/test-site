import durations from './trainingDurations.json';

export type Platform = 'windows' | 'android';

export interface LessonGuide {
  steps: readonly string[];
  /** Missing for pages without a video. */
  clip?: {
    /** Length in seconds. */
    seconds: number;
    video: string;
    poster: string;
  };
}

export interface ReferenceGroup {
  title: string;
  note?: string;
  rows: ReadonlyArray<readonly [keys: string, action: string]>;
}

export interface Lesson {
  id: string;
  section: typeof TRAINING_SECTIONS[number];
  device?: 'DynaDAQ-VR' | 'Accelerometer' | 'DynaDAQ-BPS';
  title: string;
  goal: string;
  /** Only platforms whose steps were tried in the app are listed. */
  guides: Partial<Record<Platform, LessonGuide>>;
  /** Only if the clips were made with another version than TRAINING_VERSION. */
  version?: string;
  /** Shown below the video: where the data comes from. */
  source?: string;
  /** Tables for quick reference pages. */
  reference?: readonly ReferenceGroup[];
  /** Always visible. */
  warning?: string;
  notes?: ReadonlyArray<{ question: string; answer: string }>;
}

export const PLATFORM_LABELS: Record<Platform, string> = { windows: 'Windows', android: 'Android' };

/** Size of every clip, with the step boxes on the picture. */
export const CLIP_SIZE: Record<Platform, { width: number; height: number }> = {
  windows: { width: 1582, height: 990 },
  android: { width: 800, height: 1300 },
};

/** The app version the clips and steps were made with. */
export const TRAINING_VERSION = '26.11.7';

export const TRAINING_SECTIONS = ['Getting started', 'Device setup', 'Measure', 'Analyze', 'Map & GNSS',
  'Export', 'Workflows', 'Quick reference',
] as const;

const media = (file: string) => `${import.meta.env.BASE_URL}dynadaq/training/${file}`;

function guide(platform: Platform, clip: string, steps: readonly string[]): LessonGuide {
  const name = `${platform}-${clip}`;
  return {
    steps,
    clip: {
      seconds: (durations as Record<string, number>)[name],
      video: media(`${name}.mp4`),
      poster: media(`${name}.webp`),
    },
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
    notes: [
      {
        question: 'Can I use Analyze without a device?',
        answer:
          'Yes. You only need a saved recording.',
      },
    ],
  },
  {
    id: 'set-up-program',
    section: 'Getting started',
    title: 'Set up the program',
    goal: 'Choose the theme and find the time zone and recordings folder.',
    source: 'Setup screen.',
    guides: {
      windows: guide('windows', 'setup', [
        'Open Setup and choose a theme. Unsaved changes appears at the bottom.',
        'Click Apply to save the change.',
        'Open Time zone and choose a zone. If you change it, click Apply.',
        'Check Recordings folder to see where new recordings are saved.',
      ]),
      android: guide('android', 'setup', [
        'Open Setup and choose a theme. Apply becomes available.',
        'Tap Apply to save the change.',
        'Open Time zone and choose a zone. If you change it, tap Apply.',
        'Check Recordings folder to see where new recordings are saved.',
      ]),
    },
    notes: [
      {
        question: 'Can I undo a change before I apply it?',
        answer:
          'Yes. Use Discard to return to the last saved settings.',
      },
      {
        question: 'Does the time zone change my recordings?',
        answer:
          'No. Recordings always store UTC. The time zone only changes how times are shown.',
      },
    ],
  },
  {
    id: 'vr-device',
    section: 'Device setup',
    device: 'DynaDAQ-VR',
    title: 'DynaDAQ-VR: Device',
    goal: 'Name the VR, check its battery and storage, and choose the live sensor.',
    source: 'Setup screen.',
    guides: {
      windows: guide('windows', 'vr-device', [
        'Open Setup and the Device page of the VR. The box next to Device includes it in measurement and recording.',
        'Type a name for the device.',
        'Check the sensors, firmware, battery and storage under Device information.',
        'Choose the live sensor, such as Digital or Piezo. This changes at once.',
        'Click Apply & send to sensor and wait for Sensor confirmed.',
      ]),
      android: guide('android', 'vr-device', [
        'Open Setup and the Device tab of the VR. The box next to Enabled includes it in measurement and recording.',
        'Type a name for the device.',
        'Check the sensors, firmware, battery and storage under Device information.',
        'Choose the live sensor. This changes at once.',
        'Tap Apply & send. The device list at the top shows the new name.',
      ]),
    },
    notes: [
      {
        question: 'Which names can I use?',
        answer:
          'Use up to 20 characters: letters, digits, spaces and the signs _ . and -.',
      },
      {
        question: 'Why is the IMU not in the list of live sensors?',
        answer:
          'It is off on the Recording page. Turn it on there and apply the change.',
      },
      {
        question: 'Can I see more than one sensor at the same time?',
        answer:
          'No. Only one sensor streams live at a time. The SD card can record several sensors.',
      },
    ],
  },
  {
    id: 'vr-channels',
    section: 'Device setup',
    device: 'DynaDAQ-VR',
    title: 'DynaDAQ-VR: Channels and Color',
    goal: 'Show or hide an axis and change its color.',
    source: 'Example signal.',
    guides: {
      windows: guide('windows', 'vr-channels', [
        'Open Setup and the Channels page of the VR.',
        'Click the On box of X to hide it in Measure. Click it again to show it.',
        'Scroll down to see the table of the IMU. Every sensor of the VR has its own table.',
        'Scroll back up. Click the color of X and choose a new color.',
        'Click Apply to save the color.',
        'Open Measure to see the new color.',
      ]),
      android: guide('android', 'vr-channels', [
        'Open Setup and the Channels tab of the VR.',
        'Tap the On box of X to hide it in Measure. Tap it again to show it.',
        'Find the table of the IMU below. Every sensor of the VR has its own table.',
        'Tap the color of X and choose a new color.',
        'Tap Apply to save the color.',
        'Open Measure to see the new color.',
      ]),
    },
    notes: [
      {
        question: 'Is a hidden channel still recorded?',
        answer:
          'Yes. On only changes what you see in Measure. SD card recording does not change either.',
      },
      {
        question: 'Why can I not change the On boxes of the other sensors?',
        answer:
          'Only the boxes of the live sensor can be changed. Choose the live sensor on the Device page.',
      },
      {
        question: 'Does hiding X on one sensor hide it on the others?',
        answer:
          'No. Each sensor has its own On boxes and colors. They are separate for Digital, Piezo and the IMU.',
      },
      {
        question: 'Why is there no Piezo table?',
        answer:
          'Every VR has a digital accelerometer and an IMU. Only models with P in the model code, such as VR-C40P200, also have a piezo accelerometer.',
      },
      {
        question: 'Where do I see the live values?',
        answer:
          'In Measure. The Value column in Setup is not always live, and after Apply it can show 0.000 or — until you open Measure again.',
      },
    ],
  },
  {
    id: 'vr-recording',
    section: 'Device setup',
    device: 'DynaDAQ-VR',
    title: 'DynaDAQ-VR: Recording',
    goal: 'Choose the sample rate and when the VR records to its SD card.',
    source: 'Setup screen.',
    guides: {
      windows: guide('windows', 'vr-recording', [
        'Open Setup and the Recording page of the VR.',
        'Choose which sensors record. At least one must be on.',
        'Open the sample rate of a sensor and choose a rate.',
        'Open Log mode and choose Trigger.',
        'Enter the trigger threshold in g.',
        'Click Apply & send to sensor and wait for Sensor confirmed.',
      ]),
      android: guide('android', 'vr-recording', [
        'Open Setup and the Recording tab of the VR.',
        'Open the sample rate of a sensor and choose a rate.',
        'Check Log mode. Trigger starts recording above the threshold.',
        'Enter the trigger threshold in g.',
        'Tap Apply & send.',
      ]),
    },
    notes: [
      {
        question: 'Do these settings change recordings made with Record in Measure?',
        answer:
          'The log mode does not. Live view and USB recording have their own rate limit. If the SD card rate is higher, a warning on this page shows that limit.',
      },
      {
        question: 'Why is Trigger not in the list?',
        answer:
          'Trigger is not available when Piezo records at 16000 or 20000 Hz. Digital is also turned off at these rates.',
      },
    ],
  },
  {
    id: 'vr-calibration',
    section: 'Device setup',
    device: 'DynaDAQ-VR',
    title: 'DynaDAQ-VR: Calibration',
    goal: 'Enter new calibration values and save them in the device.',
    source: 'Setup screen with example values.',
    warning:
      'Change a and b only with the values on the calibration certificate of this device. Wrong values make every later measurement on that axis wrong.',
    guides: {
      windows: guide('windows', 'vr-calibration', [
        'Open Setup and the Device page of the VR. Then open Calibration.',
        'Scroll down to the tables. Each sensor has its own values.',
        'Find a and b for the axis you want to change.',
        'Check Calibrated by and Last calibration.',
        'Enter the new value from the calibration certificate.',
        'Click Apply & send to sensor and wait for Sensor confirmed.',
      ]),
    },
    notes: [
      {
        question: 'Can I use the values in the video?',
        answer:
          'No. They are only examples. Use the values on your own calibration certificate.',
      },
      {
        question: 'What happens to the calibration date?',
        answer:
          'When you change a or b, Last calibration changes to today. Enter who made the calibration in Calibrated by.',
      },
      {
        question: 'Can I undo a change?',
        answer:
          'Before you apply it, click Discard. After that, enter the old values and apply them, so write them down before you start.',
      },
    ],
  },
  {
    id: 'acc-device',
    section: 'Device setup',
    device: 'Accelerometer',
    title: 'Accelerometer: Device',
    goal: 'Set the name, range, sample rate and unit.',
    source: 'Setup screen.',
    guides: {
      windows: guide('windows', 'acc-device', [
        'Open Setup and the Device page of the accelerometer. The box next to Device includes it in measurement and recording.',
        'Type a name for the device.',
        'Open Range and choose the measuring range.',
        'Open Sample rate and choose how many samples are taken each second.',
        'Choose g or m/s² as the unit.',
        'Click Apply & send to sensor and wait for Sensor confirmed.',
      ]),
      android: guide('android', 'acc-device', [
        'Open Setup and the Device tab of the accelerometer. The box next to Enabled includes it in measurement and recording.',
        'Type a name for the device.',
        'Open Range and choose the measuring range.',
        'Open Sample rate and choose how many samples are taken each second.',
        'Choose g or m/s² as the unit.',
        'Tap Apply & send.',
      ]),
    },
    notes: [
      {
        question: 'Why can I not change the range?',
        answer:
          'Only capacitive sensors let you change it. The range of a piezo sensor is fixed.',
      },
      {
        question: 'Does the unit change my recordings?',
        answer:
          'No. The unit only changes the display. Recordings store g.',
      },
      {
        question: 'What is Identify?',
        answer:
          'Identify appears when more than one accelerometer is connected. Shake or tap a sensor to see which one it is. Nothing is sent to the sensors.',
      },
      {
        question: 'Can I change the range or sample rate during a recording?',
        answer:
          'No. They are locked until the recording stops.',
      },
    ],
  },
  {
    id: 'acc-channels',
    section: 'Device setup',
    device: 'Accelerometer',
    title: 'Accelerometer: Channels and Color',
    goal: 'Change the color of an axis and turn off an axis you do not need.',
    source: 'Example signal.',
    warning:
      'A channel that is off is not recorded. You cannot get its data back later.',
    guides: {
      windows: guide('windows', 'acc-channels', [
        'Open Setup and the Channels page of the accelerometer.',
        'Click the color of X and choose a new color.',
        'Click the On box of Y to turn it off.',
        'Click Apply & send to sensor to save both changes.',
        'Open Measure. X has the new color, and Y is off.',
      ]),
      android: guide('android', 'acc-channels', [
        'Open Setup and the Channels tab of the accelerometer.',
        'Tap the color of X and choose a new color.',
        'Tap the On box of Y to turn it off.',
        'Tap Apply & send to save both changes.',
        'Open Measure. X has the new color, and Y is off.',
      ]),
    },
    notes: [
      {
        question: 'How can I hide an axis but still record it?',
        answer:
          'Keep it enabled in Setup. Use the axis control in Measure to hide it from the plots.',
      },
      {
        question: 'Can I turn off every axis?',
        answer:
          'No. At least one must stay on. A single-axis sensor has only Z.',
      },
      {
        question: 'Where do I see the live values?',
        answer:
          'In Measure. The Value column in Setup is not always live, and after Apply it can show 0.000 or — until you open Measure again.',
      },
    ],
  },
  {
    id: 'acc-calibration',
    section: 'Device setup',
    device: 'Accelerometer',
    title: 'Accelerometer: Calibration',
    goal: 'Enter new calibration values and save them on the sensor.',
    source: 'Setup screen with example values.',
    warning:
      'Change a and b only with the values on the calibration certificate of this sensor. Wrong values make every later measurement on that axis wrong.',
    guides: {
      windows: guide('windows', 'acc-calibration', [
        'Open Setup and the Device page of the accelerometer. Then open Calibration.',
        'Find a and b for the axis you want to change.',
        'Enter the new value from the calibration certificate.',
        'Click Apply. Wait until the bottom of the window says that the calibration was saved to the sensor.',
        'Open Calibration again and check the saved value.',
      ]),
    },
    notes: [
      {
        question: 'Can I use the values in the video?',
        answer:
          'No. They are only examples. Use the values on your own calibration certificate.',
      },
      {
        question: 'How do I know that the values are on the sensor?',
        answer:
          'Stored on the sensor appears under Calibration. If you see Not stored on the sensor yet, the values have not been saved to it.',
      },
      {
        question: 'What happens if the values are not saved to the sensor?',
        answer:
          'The next time you connect the sensor, the program uses the values stored on it.',
      },
      {
        question: 'Can I undo a change?',
        answer:
          'Before you apply it, click Discard. After that, enter the old values and apply them, so write them down before you start.',
      },
    ],
  },
  {
    id: 'bps-device',
    section: 'Device setup',
    device: 'DynaDAQ-BPS',
    title: 'DynaDAQ-BPS: Device',
    goal: 'Choose how position, speed, distance and altitude are shown.',
    source: 'Setup screen.',
    guides: {
      windows: guide('windows', 'bps-device', [
        'Open Setup and the Device page of the BPS. Serial number and Sample rate are only for information.',
        'Open Position format and choose DMS.',
        'Open Speed and choose m/s.',
        'Change the time zone, distance or altitude unit in the same way if needed.',
        'Click Apply. Settings saved appears at the bottom.',
      ]),
      android: guide('android', 'bps-device', [
        'Open Setup and the Device tab of the BPS. Serial number and Sample rate are only for information.',
        'Open Position format and choose DMS.',
        'Open Speed and choose m/s.',
        'Change the time zone, distance or altitude unit in the same way if needed.',
        'Tap Apply.',
      ]),
    },
    notes: [
      {
        question: 'Can I change the sample rate here?',
        answer:
          'No. This page only shows it.',
      },
      {
        question: 'Does the time zone apply only to the BPS?',
        answer:
          'No. It is used in the whole program. You can also change it in General.',
      },
    ],
  },
  {
    id: 'bps-channels',
    section: 'Device setup',
    device: 'DynaDAQ-BPS',
    title: 'DynaDAQ-BPS: Channels and Color',
    goal: 'Choose the readings in Measure, change a color and set the distance filter.',
    source: 'Setup screen. The antenna was not connected, so there are no values.',
    guides: {
      windows: guide('windows', 'bps-channels', [
        'Open Setup and the Channels page of the BPS.',
        'Click the On box of HDOP to turn it on.',
        'Click the color of Speed and choose a new color.',
        'Enter 1 km/h as the distance filter.',
        'Click Apply to save the changes.',
        'Open Measure to see the new color.',
      ]),
      android: guide('android', 'bps-channels', [
        'Open Setup and the Channels tab of the BPS.',
        'Tap the On box of HDOP to turn it on.',
        'Tap the color of Speed and choose a new color.',
        'Enter 1 km/h as the distance filter.',
        'Tap Apply to save the changes.',
        'Open Measure to see the new color.',
      ]),
    },
    notes: [
      {
        question: 'Why are there no values?',
        answer:
          'The antenna was disconnected during filming. To get a position, connect the antenna, place it where it has a clear view of the sky, and wait for a valid fix.',
      },
      {
        question: 'Are readings that are off still recorded?',
        answer:
          'Yes. Recordings always contain everything the device sends. At least one reading must stay on.',
      },
      {
        question: 'Does the distance filter change the speed?',
        answer:
          'No. It only changes the distance. Enter 0 to turn it off. The default is 0.5 km/h.',
      },
      {
        question: 'Where do I see the live values?',
        answer:
          'In Measure. The Value column in Setup is not always live, and after Apply it can show 0.000 or — until you open Measure again.',
      },
    ],
  },
  {
    id: 'read-live-data',
    section: 'Measure',
    title: 'Read live data',
    goal: 'Follow the plots and the meters while you measure.',
    source: 'Example signal.',
    guides: {
      windows: guide('windows', 'live', [
        'Open Measure. Each axis has its own plot, with the newest data on the right.',
        'Read the actual, min and max values in the meters.',
        'Open Properties.',
        'Set Channels to Combined to see all axes on one plot. Choose Separated to go back.',
      ]),
      android: guide('android', 'live', [
        'Open Measure. Each axis has its own plot, with the newest data on the right.',
        'Read the actual value of each axis at the top.',
        'Tap the Properties icon.',
        'Set Channels to Combined to see all axes on one plot. Choose Separated to go back.',
        'Close Properties.',
      ]),
    },
    notes: [
      {
        question: 'Why is one axis at about 1 g when the sensor is not moving?',
        answer:
          'A digital accelerometer also measures gravity, so the axis that points up shows about 1 g. A piezo sensor does not measure gravity.',
      },
    ],
  },
  {
    id: 'hide-live-signals',
    section: 'Measure',
    title: 'Show or hide live signals',
    goal: 'Focus on the axes you need without losing data.',
    source: 'Example signal.',
    guides: {
      windows: guide('windows', 'hide-live', [
        'Click the X meter to hide its plot. Click it again to show it.',
        'Record a few seconds while X is hidden.',
        'Open the recording in Analyze. X is there too.',
      ]),
      android: guide('android', 'hide-live', [
        'Tap X at the top to hide its plot. Tap it again to show it.',
        'Record a few seconds while X is hidden.',
        'Open the recording in Analyze. X is there too.',
      ]),
    },
    notes: [
      {
        question: 'Is a hidden axis still recorded?',
        answer:
          'Yes. Hiding an axis in Measure only changes what you see.',
      },
      {
        question: 'Does hiding X change the live FFT?',
        answer:
          'Yes. In Measure, a hidden axis also disappears from the FFT. In Analyze, the FFT has its own buttons.',
      },
    ],
  },
  {
    id: 'live-fft',
    section: 'Measure',
    title: 'Live FFT',
    goal: 'See which frequencies are in the signal while you measure.',
    source: 'Example signal.',
    guides: {
      windows: guide('windows', 'live-fft', [
        'Open Properties in Measure and turn on FFT.',
        'Close Properties to give the plots more space.',
        'Read the highest peak in the Peak frequency meter.',
        'Click the reset button on the FFT to start the average again.',
      ]),
      android: guide('android', 'live-fft', [
        'Tap the Properties icon in Measure and turn on FFT.',
        'Close Properties. The FFT has its own tab next to Recorder.',
        'Open the FFT tab to see the spectrum.',
        'Tap the reset button on the FFT to start the average again.',
      ]),
    },
    notes: [
      {
        question: 'Which axis does Peak frequency use?',
        answer:
          'The first visible axis. Hide X to read the peak of Y.',
      },
      {
        question: 'Why does the frequency change for a moment after an impact?',
        answer:
          'An impact contains many frequencies. It affects the average until newer blocks replace it. Reset the average to clear it right away.',
      },
    ],
  },
  {
    id: 'freeze-inspect',
    section: 'Measure',
    title: 'Freeze and inspect',
    goal: 'Hold the view and look closely at an event.',
    source: 'Example signal.',
    guides: {
      windows: guide('windows', 'freeze', [
        'Wait for the event, then click Freeze.',
        'Drag across the event to select it.',
        'Click inside the selection to zoom in.',
        'Click Fit all to see everything.',
        'Click Live to go back to the live view.',
      ]),
      android: guide('android', 'freeze', [
        'Wait for the event, then tap the Freeze icon.',
        'Drag across the event to select it.',
        'Tap inside the selection to zoom in.',
        'Tap the Fit all icon on the plot to see everything.',
        'Tap the Live icon to go back to the live view.',
      ]),
    },
    notes: [
      {
        question: 'Is a frozen view saved?',
        answer:
          'No. Freeze only holds the view. Use Record to save data.',
      },
    ],
  },
  {
    id: 'record-data',
    section: 'Measure',
    title: 'Record data',
    goal: 'Save a live signal and open the recording.',
    source: 'Example signal.',
    guides: {
      windows: guide('windows', 'record', [
        'Open Measure and check the live signal.',
        'Click Record to start.',
        'Click Stop rec to finish.',
        'Open Analyze and click the new recording at the top of the list.',
      ]),
      android: guide('android', 'record', [
        'Open Measure and check the live signal.',
        'Tap Record to start.',
        'Tap Stop rec to finish. A message shows the name of the recording.',
        'Open Analyze. The new recording opens.',
      ]),
    },
    notes: [
      {
        question: 'Are hidden axes recorded?',
        answer:
          'Yes. Hiding an axis in Measure only changes what you see.',
      },
      {
        question: 'Where can I change the recordings folder?',
        answer:
          'Open Setup and look for Recordings folder.',
      },
    ],
  },
  {
    id: 'zoom',
    section: 'Analyze',
    title: 'Zoom in and out',
    goal: 'Look closely at an event and return to the whole recording.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'zoom', [
        'Turn the mouse wheel over an event to zoom in or out.',
        'Right-click to go back one step.',
        'Double-click the plot to see the whole recording.',
        'Drag to select a range, then click inside it to zoom in.',
        'Click Fit all to see the whole recording again.',
      ]),
      android: guide('android', 'zoom', [
        'Drag across the plot to select a range.',
        'Tap inside the range to zoom in. The selection is cleared.',
        'Double-tap the plot to go back one step.',
        'Select another range and tap inside it.',
        'Tap the Fit all icon to see the whole recording again.',
      ]),
    },
    notes: [
      {
        question: 'How do I return to the whole recording?',
        answer:
          'Use Fit all on either platform. On Windows, you can also double-click the plot.',
      },
      {
        question: 'Does zooming change the statistics?',
        answer:
          'Yes, if no range is selected. Statistics, FFT and export then use the part you see.',
      },
    ],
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
    id: 'fft-settings',
    section: 'Analyze',
    title: 'Compare FFT settings',
    goal: 'See what Averaging and Readout change.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'fft-settings', [
        'Open a recording and select a long range, so the FFT has several blocks.',
        'Click FFT, turn on Show FFT and click Apply. Averaging is set to RMS.',
        'Click FFT again, set Averaging to Max hold and click Apply.',
        'Click FFT, set Readout to RMS and click Apply. The shape stays the same, but the values are lower.',
      ]),
      android: guide('android', 'fft-settings', [
        'Open a recording and select a long range, so the FFT has several blocks.',
        'Tap the FFT icon, turn on Show FFT and tap Apply. Averaging is set to RMS.',
        'Tap the FFT icon again, set Averaging to Max hold and tap Apply.',
        'Tap the FFT icon, set Readout to RMS and tap Apply. The shape stays the same, but the values are lower.',
      ]),
    },
    notes: [
      {
        question: 'When should I use Max hold?',
        answer:
          'Use it to find short events. It keeps the highest value at each frequency, while RMS averages all blocks.',
      },
      {
        question: 'How are Peak and RMS readout related?',
        answer:
          'RMS readout is the Peak readout divided by √2.',
      },
      {
        question: 'Why do RMS and Max hold sometimes look the same?',
        answer:
          'If the range has only one block, there is nothing to average or compare. The number of blocks is shown on the FFT. Select a longer range.',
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
    id: 'replay-route',
    section: 'Map & GNSS',
    title: 'Replay a route',
    goal: 'Follow the signal and the position on the map together.',
    source: 'Example recording.',
    guides: {
      windows: guide('windows', 'route', [
        'Open a recording with BPS data in Analyze.',
        'Choose a playback speed.',
        'Click Play. The arrow on the map follows the route. Click Pause to stop.',
        'Click the plot to jump to another moment.',
        'Click the start button to go back to the beginning.',
      ]),
      android: guide('android', 'route', [
        'Open a recording with BPS data in Analyze, then open Map.',
        'Choose a playback speed.',
        'Tap Play. The arrow on the map follows the route. Tap Pause to stop.',
        'Open Recorder. The cursor is at the same moment.',
        'Tap the plot to choose another moment, then open Map again. The arrow is at that moment.',
      ]),
    },
    notes: [
      {
        question: 'Can I control playback with the Windows keyboard?',
        answer:
          'Yes. Press Space to play or pause, and use the left and right arrows to move by 1 second.',
      },
      {
        question: 'Do I need an internet connection?',
        answer:
          'You may need one to load the map images. The plots do not need a connection.',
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
    goal: 'Choose which channels to include in an export.',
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
  {
    id: 'csv-excel',
    section: 'Export',
    title: 'Set up CSV for Excel',
    goal: 'Make a CSV file that opens in separate columns in Excel.',
    source: VR_RECORDING,
    warning: REPLACE_WARNING,
    guides: {
      windows: guide('windows', 'csv', [
        'Open a recording in Analyze and open Properties.',
        'If your Excel uses decimal commas, set Columns to Semicolon and Decimal to Comma.',
        'Turn off Info lines, so the table starts in the first row.',
        'Select a range, click Export and choose CSV (C1–C2).',
        'Open the file in Excel. Each value is in its own column.',
      ]),
      android: guide('android', 'csv', [
        'Open a recording in Analyze, tap the Properties icon and scroll down to the Export options.',
        'If your spreadsheet app uses decimal commas, set Columns to Semicolon and Decimal to Comma.',
        'Turn off Info lines, so the table starts in the first row.',
        'Select a range, tap the export icon and choose CSV (C1–C2).',
        'Open the file in your spreadsheet app. Each value is in its own column.',
      ]),
    },
    notes: [
      {
        question: 'Which settings do I need if Excel uses decimal points?',
        answer:
          'Usually Columns: Comma and Decimal: Point.',
      },
      {
        question: 'What do I lose if I turn off Info lines?',
        answer:
          'The start time, sample rate and source are not written to the file. Keep them on if you need these details.',
      },
      {
        question: 'Do I need to set this up every time?',
        answer:
          'No. The settings apply to all recordings until you change them.',
      },
    ],
  },
  {
    id: 'dominant-frequency',
    section: 'Workflows',
    title: 'Find the dominant frequency',
    goal: 'Find the strongest frequency in one part of a recording.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'dominant', [
        'Open a recording and drag across the vibration you want to study.',
        'Click FFT, turn on Show FFT and click Apply.',
        'Use the X, Y and Z buttons above the FFT to show only the axis you need.',
        'Read the label on the highest peak.',
      ]),
      android: guide('android', 'dominant', [
        'Open a recording and drag across the vibration you want to study.',
        'Tap the FFT icon, turn on Show FFT and tap Apply.',
        'Use the X, Y and Z buttons above the FFT to show only the axis you need.',
        'Read the label on the highest peak.',
      ]),
    },
    notes: [
      {
        question: 'Why does the result change with the range?',
        answer:
          'The FFT uses only the part you select. Choose a range that contains the vibration you want to study.',
      },
    ],
  },
  {
    id: 'measure-impact',
    section: 'Workflows',
    title: 'Measure an impact',
    goal: 'Read the highest and lowest values of one impact.',
    source: VR_RECORDING,
    guides: {
      windows: guide('windows', 'impact', [
        'Open a recording and drag across the impact.',
        'Read Min and Max for each axis in Statistics. The larger distance from the resting level shows the peak.',
        'Click inside the selection to zoom in on the impact.',
        'Click Fit all to see the whole recording again.',
      ]),
      android: guide('android', 'impact', [
        'Open a recording and drag across the impact. Make the range wide enough to tap inside it.',
        'Read Min and Max for each axis in Statistics. The larger distance from the resting level shows the peak.',
        'Tap inside the selection to zoom in on the impact.',
        'Tap the Fit all icon to see the whole recording again.',
      ]),
    },
    notes: [
      {
        question: 'Why is Z about 1 g before the impact?',
        answer:
          'In this recording, Z points up and the sensor also measures gravity. Min and Max on Z include this 1 g.',
      },
      {
        question: 'Can I filter the signal first?',
        answer:
          'A filter can change the peak. Read the peak without a filter, or note the filter next to your result.',
      },
    ],
  },
  {
    id: 'keyboard-shortcuts',
    section: 'Quick reference',
    title: 'Keyboard shortcuts',
    goal: 'Work faster with the keyboard.',
    guides: { windows: { steps: [] } },
    reference: [
      {
        title: 'Everywhere',
        rows: [
          ['Ctrl+1', 'Open Setup'],
          ['Ctrl+2', 'Open Measure'],
          ['Ctrl+3', 'Open Analyze'],
          ['F11', 'Turn full screen on or off'],
          ['Esc', 'Leave full screen'],
        ],
      },
      {
        title: 'Setup',
        rows: [['Ctrl+S', 'Apply the changes']],
      },
      {
        title: 'Measure',
        note: 'These keys work while a device is connected.',
        rows: [
          ['Space', 'Start or stop measuring'],
          ['R', 'Start or stop recording'],
          ['F', 'Freeze the view or go back to live'],
        ],
      },
      {
        title: 'Analyze',
        rows: [
          ['Ctrl+O', 'Open a recording'],
          ['Ctrl+B', 'Show or hide the recordings list'],
          ['F2', 'Rename the open recording'],
          ['Z', 'Zoom in to the selected range'],
          ['Backspace', 'Go back one zoom step'],
          ['Home', 'Show the whole recording and clear the selection'],
        ],
      },
      {
        title: 'Route playback in Analyze',
        note: 'These keys work in recordings with BPS data.',
        rows: [
          ['Space', 'Play or pause'],
          ['Right arrow', 'Move forward 1 second'],
          ['Left arrow', 'Move back 1 second'],
        ],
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

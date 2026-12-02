/** Longer explanations for the lessons. They are shared by Windows and Android. */
export interface LessonDetails {
  /** What the lesson shows and when it is useful. One string per paragraph. */
  about: readonly string[];
  terms?: ReadonlyArray<readonly [term: string, meaning: string]>;
}

const RANGE_TERMS = [
  ['C1 and C2', 'The start and end of the range you select on the plot.'],
  ['RMS', 'The overall level of the signal. It includes any constant part, such as gravity on Z.'],
  ['Mean', 'The average value. It shows the constant part of the signal.'],
  ['Min and Max', 'The lowest and highest values in the range.'],
  ['Peak-peak', 'The difference between Max and Min.'],
  ['Δt', 'The length of the range in seconds.'],
] as const;

export const LESSON_DETAILS: Record<string, LessonDetails> = {
  'program-tour': {
    about: [
      'DynaDAQ One has three screens, and they follow the order of a measurement. You prepare the program and devices in Setup, watch and record signals in Measure, and study recordings in Analyze.',
      'Start here if you are new to the program. The other lessons assume that you know these three screens.',
    ],
    terms: [
      ['Setup', 'Program settings, and the settings of each connected device.'],
      ['Measure', 'Live plots, meters, FFT and recording.'],
      ['Analyze', 'Saved recordings, with statistics, FFT, filters and export.'],
    ],
  },
  'set-up-program': {
    about: [
      'Check these settings before your first measurement, so you know how times are shown and where your recordings are saved.',
      'Nothing changes until you apply it. The bottom of the window shows whether you have unsaved changes.',
    ],
    terms: [
      ['Theme', 'Light, Dark, or System to follow the Windows setting.'],
      ['Time zone', 'The zone used to show times. Recordings always store UTC.'],
      ['Recordings folder', 'The folder where new recordings are saved.'],
      ['Apply and Discard', 'Apply saves your changes. Discard removes the ones you have not applied.'],
    ],
  },
  'vr-device': {
    about: [
      'The Device page shows what the VR contains and how full its storage is. Check the battery and storage before a long recording.',
      'The upload mark shows which settings are sent to the device when you apply them. The live sensor has no such mark, because it changes at once.',
    ],
    terms: [
      ['Device box', 'Includes the device in measurement and recording.'],
      ['Serial', 'The serial number. It tells which sensors the unit has. For example, VR-C40P200-S-0058 has a 40 g digital and a 200 g piezo accelerometer.'],
      ['IMU', 'Measures acceleration, angular rate and orientation. Every VR has one.'],
      ['Live sensor', 'The sensor you see in Measure and record with the program.'],
      ['Upload mark', 'Marks settings that are sent to the device on Apply.'],
    ],
  },
  'vr-channels': {
    about: [
      'Use this page to choose what you see in Measure. The On boxes work at once, but a new color is saved only when you apply it.',
      'Digital, Piezo and the IMU have separate On boxes and colors. The IMU has nine channels: acceleration (Ax, Ay, Az), angular rate (Gx, Gy, Gz), Roll, Pitch and Heading. Models without a piezo sensor have no Piezo table.',
    ],
    terms: [
      ['On', 'Shows the channel in Measure. It does not change what is recorded.'],
      ['Color', 'The color of the channel in plots and meters.'],
      ['Default', 'Brings back the original color.'],
    ],
  },
  'vr-recording': {
    about: [
      'The VR can record to its SD card without a computer. This page sets which sensors it uses, how fast they record and when recording starts.',
      'A higher sample rate shows faster changes, but it uses more space. Use Trigger to start recording when the signal is strong enough, or Timer to record for a set time.',
    ],
    terms: [
      ['Standard', 'Records while the VR is on.'],
      ['Trigger', 'Starts recording when the signal goes above the threshold.'],
      ['Timer', 'Records for a set time, from 1 second to 30 days.'],
      ['Trigger threshold', 'The level in g that starts a recording. It can be from 0 g to the range of the digital sensor.'],
      ['Sample rate', 'How many values are recorded each second, in Hz.'],
    ],
  },
  'vr-calibration': {
    about: [
      'Calibration corrects the values of each axis. The VR calculates value = raw / sensitivity × a + b inside the device.',
      'Each axis of each sensor has its own a and b. Check the sensor and axis before you type a value.',
    ],
    terms: [
      ['a (scale)', 'Multiplies the value after it is divided by the sensitivity.'],
      ['b (offset)', 'Is added after a. It moves all values up or down.'],
      ['Calibrated by', 'The person or company that made the calibration.'],
      ['Last calibration', 'The date of the last calibration.'],
    ],
  },
  'acc-device': {
    about: [
      'Set the range and sample rate before you measure. Choose a range that is larger than the highest acceleration you expect. The options depend on the sensor.',
      'A higher sample rate shows faster changes, but it makes larger recordings. The name helps you find the device in Measure, Analyze and exports.',
    ],
    terms: [
      ['Range', 'The highest positive and negative acceleration the sensor can measure.'],
      ['S/s', 'Samples per second for each axis.'],
      ['Unit', 'g or m/s² on the screen. 1 g is about 9.81 m/s².'],
      ['Upload mark', 'Marks settings that are sent to the sensor on Apply.'],
    ],
  },
  'acc-channels': {
    about: [
      'Use this page to choose which axes are measured. The On setting is sent to the sensor, and it also changes what is recorded.',
      'A color only changes how the axis looks. Both changes start when you apply them.',
    ],
    terms: [
      ['On', 'Turns the axis on. An axis that is off is not recorded.'],
      ['Color', 'The color of the axis in plots and meters.'],
      ['Default', 'Brings back the original color.'],
    ],
  },
  'acc-calibration': {
    about: [
      'Calibration corrects the values of each axis. The program calculates y = a·x + b before it shows or records a value.',
      'The values are stored on the sensor. Check the axis before you type a value.',
    ],
    terms: [
      ['x and y', 'x is the value from the sensor. y is the corrected value.'],
      ['a (scale)', 'Multiplies the value from the sensor.'],
      ['b (offset)', 'Is added after a. It moves all values up or down.'],
    ],
  },
  'bps-device': {
    about: [
      'This page sets the units and formats used to show BPS data. Choose the ones you use in your work.',
      'Nothing is sent to the BPS. The program saves these settings when you apply them.',
    ],
    terms: [
      ['Decimal', 'Shows a position in decimal degrees, such as 41.0123456°.'],
      ['DMS', 'Shows a position in degrees, minutes and seconds, such as 41°00\'44".'],
      ['Serial number', 'The serial number of the BPS, such as B50-0001. 50 is the sample rate in Hz.'],
      ['Sample rate', 'How many times each second the BPS sends data, in Hz.'],
    ],
  },
  'bps-channels': {
    about: [
      'Use this page to show only the readings you need in Measure. This does not change what is recorded.',
      'When you stand still, small changes in the measured position can look like slow movement. The distance filter keeps speeds below its value out of the distance.',
    ],
    terms: [
      ['HDOP', 'Shows how well the satellites are placed for finding your position. A lower value is better.'],
      ['Fix', 'The type of position solution, such as GPS.'],
      ['Distance filter', 'Speeds below this value do not add to the distance.'],
    ],
  },
  'read-live-data': {
    about: [
      'Use the live view to check the signal before you record. You can see whether every axis responds and how large the values are.',
      'Separate plots make small signals easier to see, because each axis has its own scale. One combined plot makes it easier to compare the axes.',
    ],
    terms: [
      ['Actual', 'The current value in the meter.'],
      ['Min and max', 'The lowest and highest values in the time window.'],
      ['Window', 'How many seconds the plots and meters cover.'],
      ['Separated and Combined', 'One plot for each axis, or all axes on one plot.'],
    ],
  },
  'hide-live-signals': {
    about: [
      'Hide an axis when you want to focus on the others. The remaining plots become larger and easier to read.',
      'This only changes the view. The video records while X is hidden, then opens the recording to show that X was saved too.',
    ],
  },
  'live-fft': {
    about: [
      'The plots show how the signal changes over time. The FFT shows which frequencies it contains, so a regular vibration appears as a peak.',
      'Watch the FFT while you measure to see how a change, such as a different machine speed, moves the peaks. Reset the average after the change, so older data no longer affects the result.',
    ],
    terms: [
      ['Peak frequency', 'The frequency of the highest peak. By default, the search starts at 2 Hz.'],
      ['Points', 'The number of samples in each FFT block. More points separate close frequencies better, but each block takes longer.'],
      ['Δf', 'The distance between two neighboring FFT points, in Hz. It is shown on the FFT.'],
      ['Window', 'Reduces the error caused by cutting the signal into blocks. Hanning is a good general choice. Flat-top reads the height of a peak more accurately.'],
      ['Averaging', 'Combines several blocks. RMS averaging gives a steadier result.'],
    ],
  },
  'freeze-inspect': {
    about: [
      'Short events can leave the screen before you can look at them. Freeze holds the view so you can select the event and zoom in.',
      'The frozen view covers only the current time window, so freeze soon after the event. To keep the data, make a recording.',
    ],
    terms: [
      ['Freeze and Live', 'Freeze holds the view. Live returns to the current signal.'],
      ['Fit all', 'Shows the whole frozen view and clears the selection.'],
    ],
  },
  'record-data': {
    about: [
      'The live view does not save anything. Record the signal if you want to analyze, export or share it later.',
      'You can stop a recording yourself or choose a duration before you start. When it stops, the program shows the name of the new recording.',
    ],
    terms: [
      ['Manual', 'The recording continues until you stop it. The menu next to Record also lets you choose a duration.'],
      ['.dqrec', 'The DynaDAQ One recording file. Open it in Analyze.'],
    ],
  },
  zoom: {
    about: [
      'A long recording can hide short events. Zoom in to see their shape, then return to the whole recording when you have finished.',
      'Selecting a range lets you choose exactly where the view starts and ends. On Windows, the mouse wheel is also quick for a first look.',
    ],
    terms: [
      ['View', 'The part of the recording you see on the plot. If no range is selected, statistics, FFT and export use the view.'],
      ['Fit all', 'Shows the whole recording and clears the selection.'],
    ],
  },
  'analyze-range': {
    about: [
      'Values for a whole recording mix quiet parts, impacts and vibration. Select one event to get values that describe only that event.',
      'In the video, the statistics change when the range is selected. The FFT then shows which frequencies are in the same range.',
    ],
    terms: RANGE_TERMS,
  },
  'hide-channels': {
    about: [
      'Hide the axes you do not need to make the plots larger. This helps when one axis contains the event you want to study.',
      'A hidden axis has no plot or statistics, but its button stays in place. Use the same button to show the axis again.',
    ],
  },
  'fft-settings': {
    about: [
      'The same signal can look different with other FFT settings. Use the same settings whenever you compare recordings or results.',
      'The video uses a long range with many blocks. Max hold is higher than RMS because it keeps the largest value at each frequency, while RMS also includes the quiet blocks.',
    ],
    terms: [
      ['Block', 'One part of the range used for an FFT. Its length depends on Points.'],
      ['Off', 'Uses one block, without averaging.'],
      ['RMS averaging', 'Shows the RMS average of all blocks. Use it for steady vibration.'],
      ['Max hold', 'Keeps the highest value at each frequency. Use it to find short events.'],
      ['Overlap', 'How much neighboring blocks share. More overlap gives more blocks from the same range.'],
      ['Readout', 'Shows values as Peak or RMS. This is separate from RMS averaging.'],
    ],
  },
  'filter-signal': {
    about: [
      'A filter keeps the frequencies you want to study and reduces the others. This example keeps 10–300 Hz, which removes slow movement and reduces high frequencies.',
      'Before filtering, the mean of Z is about 1 g because the sensor measures gravity. After filtering, the mean is about 0. The original recording does not change.',
    ],
    terms: [
      ['Low-pass', 'Keeps frequencies below the cutoff.'],
      ['High-pass', 'Keeps frequencies above the cutoff.'],
      ['Band-pass', 'Keeps frequencies between the lower and upper cutoffs.'],
      ['Cutoff', 'The frequency where the filter starts to reduce the signal. The change is gradual.'],
      ['Remove mean', 'Removes the average value, also called the DC offset.'],
    ],
  },
  'replay-route': {
    about: [
      'Replay a route to see the signal, speed and position together. For example, find a peak on the plot and check where it appears on the map.',
      'Use a higher speed to look through a long recording. Then jump to the moment you want to study.',
    ],
    terms: [
      ['Orange cursor', 'The current moment. The plots, values and map all use it.'],
      ['Playback speed', '1x is real time. You can choose up to 20x.'],
      ['Speed, heading and altitude', 'BPS values at the orange cursor.'],
    ],
  },
  'export-range': {
    about: [
      'Export data when you want to use it in another program. Select a range first if you need only one event, so the file is smaller and easier to use.',
      'If a filter is on, the filtered signal is exported. Turn the filter off if you need the unfiltered values.',
    ],
    terms: [
      ['CSV', 'A text file that programs such as Excel can open.'],
      ['MATLAB .mat', 'A data file for MATLAB.'],
      ['C1–C2 or View', 'The menu shows what will be exported: the selected range, or the part you see if there is no selection.'],
    ],
  },
  'choose-export': {
    about: [
      'Hiding an axis does not remove it from the exported file. To leave it out, also turn on Only visible channels.',
      'In the video, X is hidden and the option is turned on. The message says that 2 of 3 channels were exported, so you can check the result right away.',
    ],
    terms: [
      ['Only visible channels', 'Exports only the axes shown on the plot. The time column is always included.'],
    ],
  },
  'csv-excel': {
    about: [
      'Excel uses the number format set on your computer. If the file uses another format, all values can appear in one column or be read incorrectly.',
      'Many European computers use decimal commas. They usually need semicolons between columns. The video uses these settings.',
    ],
    terms: [
      ['Columns', 'The character between columns: comma, semicolon or tab.'],
      ['Decimal', 'The decimal sign in numbers: a point or a comma.'],
      ['Digits', 'The number of significant digits. Auto keeps full precision.'],
      ['Column names', 'Adds a row with names such as time_s and X_g.'],
      ['Info lines', 'Lines at the top that start with # and show details such as the source, start time and sample rate.'],
    ],
  },
  'dominant-frequency': {
    about: [
      'The dominant frequency is the strongest frequency in the signal. Compare it with known values, such as the rotation speed of a machine, to look for a possible source.',
      'In the video, the highest labeled peak on Z is about 261 Hz for the selected range. A peak does not prove the cause by itself, so compare it with other measurements.',
    ],
    terms: [
      ['Dominant frequency', 'The frequency with the highest peak in the FFT.'],
      ['Hz', 'Cycles per second. To compare Hz with a rotation speed in rpm, multiply Hz by 60.'],
      ['Δf', 'The distance between two neighboring FFT points, in Hz. It is shown on the FFT.'],
    ],
  },
  'measure-impact': {
    about: [
      'Select a short range around the impact, so that other events do not affect the values. Include the whole impact, because the highest and lowest values can occur at different moments.',
      'Check every axis, because an impact can be stronger in one direction. The sample rate also matters, because a low rate can miss the top of a very short impact.',
    ],
    terms: [
      ['Min and Max', 'The lowest and highest values in the range. A large negative Min can also be the peak.'],
      ['Peak-peak', 'The difference between Max and Min. It is not the same as the peak of the impact.'],
      ['g', 'A unit of acceleration. 1 g is about 9.81 m/s².'],
    ],
  },
  'keyboard-shortcuts': {
    about: [
      'These shortcuts work in the Windows version. Shortcuts without Ctrl do not run while you type in a text field, so you can type normally.',
    ],
  },
};

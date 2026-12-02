/** Longer explanations for the lessons. They are shared by Windows and Android. */
export interface LessonDetails {
  /** What the lesson shows and when it is useful. One string per paragraph. */
  about: readonly string[];
  check?: string;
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
      "A measurement usually starts in Setup, where you check the program and connected devices. Measure shows the incoming signal and lets you save it. Analyze opens saved data so you can inspect an event, look at its frequencies, or export it.",
      "You can practice the Analyze steps with any saved recording. A connected device is needed for the live part of the tour.",
    ],
    check: "Open a saved recording and identify its time plot and Statistics. You now know where to return after a measurement.",
    terms: [
      ['Setup', 'Program settings, and the settings of each connected device.'],
      ['Measure', 'Live plots, meters, FFT and recording.'],
      ['Analyze', 'Saved recordings, with statistics, FFT, filters and export.'],
    ],
  },
  'set-up-program': {
    about: [
      "Before recording, check which time zone the program uses for timestamps and which folder receives new files. The theme affects readability, so choose one that suits the screen and lighting.",
      "Apply commits the pending settings. Use Discard if you want to return to the last saved settings before you apply.",
    ],
    check: "Reopen Setup and check the displayed time zone and recordings folder. The selected theme should already be visible.",
    terms: [
      ['Theme', 'Light, Dark, or System to follow the Windows setting.'],
      ['Time zone', 'The zone used to show times. Recordings always store UTC.'],
      ['Recordings folder', 'The folder where new recordings are saved.'],
      ['Apply and Discard', 'Apply saves your changes. Discard removes the ones you have not applied.'],
    ],
  },
  'vr-device': {
    about: [
      "Use Device information to identify the unit and check its battery and available storage before a long session. Give it a recognizable name when you work with several units or move one between measurement points.",
      "Choose Live sensor based on what you want to see over USB. A VR streams one sensor at a time. Its SD card can log several sensors according to the Recording settings.",
    ],
    check: "In Measure, check that the device appears under the chosen name and that the plotted channels belong to the selected live sensor.",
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
      "The VR has separate channel tables for Digital, IMU, and Piezo on models that include it. Choose the live sensor first because its table controls the axes you see in Measure. The IMU table covers acceleration, angular rate, and orientation.",
      "Use a distinctive color to keep the same axis easy to recognize in plots and meters. The On boxes for the live sensor take effect immediately. Apply saves the color.",
    ],
    check: "Open Measure and find X in the new color. If you hid an axis using On, it is still available in the recording.",
    terms: [
      ['On', 'Shows the channel in Measure. It does not change what is recorded.'],
      ['Color', 'The color of the channel in plots and meters.'],
      ['Default', 'Brings back the original color.'],
    ],
  },
  'vr-recording': {
    about: [
      "Configure this page when the VR will record on its own SD card. Use Standard to log while the VR is on, Trigger when recording should start above an acceleration threshold, or Timer for a fixed duration. Keep at least one sensor enabled.",
      "A higher sample rate captures faster changes and fills the card sooner. Check the displayed USB rate limit separately if you also plan to stream or record through Measure.",
    ],
    check: "After applying, confirm the selected sample rate, log mode, and trigger threshold before leaving Setup.",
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
      "Use the calibration certificate for the connected VR. Match the serial number, sensor table, and axis before entering the scale and offset because Digital, Piezo, and IMU can have separate values.",
      "Write down the existing values first. The VR divides the raw reading by its sensitivity, multiplies by a, and adds b. Changing either coefficient affects later readings for that axis.",
    ],
    check: "Wait for Sensor confirmed, then check the coefficients, calibration date, and Calibrated by entry for the edited axis.",
    terms: [
      ['a (scale)', 'Multiplies the value after it is divided by the sensitivity.'],
      ['b (offset)', 'Is added after a. It moves all values up or down.'],
      ['Calibrated by', 'The person or company that made the calibration.'],
      ['Last calibration', 'The date of the last calibration.'],
    ],
  },
  'acc-device': {
    about: [
      "Set the measuring range above the largest acceleration you expect. A signal outside that range can clip at the limit. Choose the sample rate based on how quickly the signal changes, especially if you need to capture a short event.",
      "A descriptive name helps you recognize the sensor in Measure, Analyze, and exported data. Choose g or m/s² for the display and use the same unit when comparing readings.",
    ],
    check: "After applying, return to Device to confirm the range and sample rate. Open Measure and check the displayed unit.",
    terms: [
      ['Range', 'The highest positive and negative acceleration the sensor can measure.'],
      ['S/s', 'Samples per second for each axis.'],
      ['Unit', 'g or m/s² on the screen. 1 g is about 9.81 m/s².'],
      ['Upload mark', 'Marks settings that are sent to the sensor on Apply.'],
    ],
  },
  'acc-channels': {
    about: [
      "Use Channels and Color to configure which axes the accelerometer sends and how the plots look. In this example, X gets a new color and Y is disabled. Keep every axis you may need for analysis enabled before you start recording.",
      "For a temporary view with fewer plots, keep the axes enabled in Setup and hide the extra ones in Measure. Use the color control when you only want to make an axis easier to recognize.",
    ],
    check: "In Measure, check that X uses the new color and Y is absent. Re-enable Y and apply the change before recording if you need its data.",
    terms: [
      ['On', 'Turns the axis on. An axis that is off is not recorded.'],
      ['Color', 'The color of the axis in plots and meters.'],
      ['Default', 'Brings back the original color.'],
    ],
  },
  'acc-calibration': {
    about: [
      "Find the certificate for the connected accelerometer and match the coefficient pair to the correct axis. The program uses y = a × x + b to correct the reading before displaying or recording it.",
      "Keep a copy of the current values first. After Apply, check the sensor storage status so you know which values will load the next time you connect.",
    ],
    check: "Reopen Calibration and verify the saved coefficients and the Stored on the sensor status.",
    terms: [
      ['x and y', 'x is the value from the sensor. y is the corrected value.'],
      ['a (scale)', 'Multiplies the value from the sensor.'],
      ['b (offset)', 'Is added after a. It moves all values up or down.'],
    ],
  },
  'bps-device': {
    about: [
      "Set the formats you want to read in the app. Decimal degrees are easy to copy into a map or spreadsheet. DMS displays the same position in degrees, minutes, and seconds. Choose speed, distance, and altitude units that suit your work.",
      "Serial number and sample rate identify the connected BPS. Apply saves the display settings in DynaDAQ One. The time zone is shared with General settings.",
    ],
    check: "Check that Position format shows DMS and Speed shows m/s. With a valid fix, Measure displays the readings in those formats.",
    terms: [
      ['Decimal', 'Shows a position in decimal degrees, such as 41.0123456°.'],
      ['DMS', 'Shows a position in degrees, minutes and seconds, such as 41°00\'44".'],
      ['Serial number', 'The serial number of the BPS, such as B50-0001. 50 is the sample rate in Hz.'],
      ['Sample rate', 'How many times each second the BPS sends data, in Hz.'],
    ],
  },
  'bps-channels': {
    about: [
      "Show the GNSS readings you need during a run. HDOP helps you judge satellite geometry, and Fix shows whether a position is available. Using a distinctive color for Speed makes it easier to pick out in Measure.",
      "The distance filter is a speed threshold for accumulating distance. The example uses 1 km/h to limit false distance from small position changes while standing still.",
    ],
    check: "Verify the selected color and enabled readings in Measure. The clip shows No fix because the antenna was disconnected. A valid fix is needed for position readings.",
    terms: [
      ['HDOP', 'Shows how well the satellites are placed for finding your position. A lower value is better.'],
      ['Fix', 'The type of position solution, such as GPS.'],
      ['Distance filter', 'Speeds below this value do not add to the distance.'],
    ],
  },
  'read-live-data': {
    about: [
      "Use Measure before you start a recording to confirm the expected axes are present and respond to motion. Actual shows the current reading. Min and Max tell you how far it moved during the visible time window.",
      "Use Separated plots when a small signal is hard to see beside a larger one. Use Combined when you want to compare the timing and amplitude of the axes on the same plot.",
    ],
    check: "Check that the time plot updates and that motion on the sensor appears on the expected axis. Adjust Window if the event goes off screen too quickly.",
    terms: [
      ['Actual', 'The current value in the meter.'],
      ['Min and max', 'The lowest and highest values in the time window.'],
      ['Window', 'How many seconds the plots and meters cover.'],
      ['Separated and Combined', 'One plot for each axis, or all axes on one plot.'],
    ],
  },
  'hide-live-signals': {
    about: [
      "Use the axis controls in Measure to focus on one or two signals during a busy measurement. The remaining plots have more room, which helps when you need to read small changes on a narrow screen.",
      "In this example, X is hidden while you make a recording. You can open the file in Analyze and find X there because Measure visibility is a display setting.",
    ],
    check: "Hide X, make a short recording, and open it in Analyze. Check that X is available alongside the other recorded axes.",
  },
  'live-fft': {
    about: [
      "Use Live FFT when you want to see which frequencies are present while a machine is running. A repeating vibration appears as a peak. If the machine speed changes, look for the peak to move along the frequency axis.",
      "The Peak frequency meter follows the first visible axis. When comparing two operating conditions, reset the average after the change so the spectrum reflects the new condition.",
    ],
    check: "Find the strongest peak in Hz and note the axis. After resetting the average, watch the spectrum build again from new samples.",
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
      "Freeze the view right after a short event so the rolling plot stops moving. Select the event you want to study and zoom in to examine how it changes over time.",
      "Freeze captures the current view for inspection. If the event has already left the visible time window, use a saved recording to inspect it.",
    ],
    check: "After zooming, use Fit all to see the full frozen window. Return to Live and check that the plot is updating again.",
    terms: [
      ['Freeze and Live', 'Freeze holds the view. Live returns to the current signal.'],
      ['Fit all', 'Shows the whole frozen view and clears the selection.'],
    ],
  },
  'record-data': {
    about: [
      "Start in Measure and check that the signals you need are visible or enabled at the device. Use Record to save data for later inspection. You can stop manually or choose a duration from the recording options.",
      "When recording stops, note the name of the new .dqrec file. Analyze is where you verify the data and work with the saved file.",
    ],
    check: "Open the new recording and check that the expected axes and time span are present.",
    terms: [
      ['Manual', 'The recording continues until you stop it. The menu next to Record also lets you choose a duration.'],
      ['.dqrec', 'The DynaDAQ One recording file. Open it in Analyze.'],
    ],
  },
  zoom: {
    about: [
      "Zoom in when an event is too short to read at the scale of a long recording. A selected range lets you choose the exact interval to enlarge. On Windows, the mouse wheel is also useful for a quick first look.",
      "Zooming changes the visible time interval. With no active C1–C2 selection, statistics, FFT, and export use that visible interval. Use Fit all when you want the full recording again.",
    ],
    check: "Watch the time axis narrow around the event, then use Fit all to restore the full span.",
    terms: [
      ['View', 'The part of the recording you see on the plot. If no range is selected, statistics, FFT and export use the view.'],
      ['Fit all', 'Shows the whole recording and clears the selection.'],
    ],
  },
  'analyze-range': {
    about: [
      "Use C1 and C2 to mark the start and end of the event you want to measure. Choose both boundaries so unrelated motion and quiet periods stay outside the range. Statistics then describe just the interval you selected.",
      "Use the FFT on the same range to see which frequencies contribute to that event. The FFT axis buttons let you compare spectra from different channels.",
    ],
    check: "Check that C1 and C2 bracket the event, then confirm that the statistics and FFT respond when you move a boundary.",
    terms: RANGE_TERMS,
  },
  'hide-channels': {
    about: [
      "Use the X, Y, and Z controls in Statistics to give the axes you need more room. This is useful when an event appears clearly on one axis and the other plots make it harder to see.",
      "The FFT has its own axis buttons. The export setting Only visible channels uses the axes shown on the time plot, so check that option before exporting.",
    ],
    check: "Hide X and check that its plot and statistics disappear. Select X again to restore both.",
  },
  'fft-settings': {
    about: [
      "Keep the same recording, time range, and axis while comparing settings. The selected interval should be long enough for several FFT blocks. RMS averaging represents the levels across the blocks, while Max hold preserves the largest level at each frequency.",
      "After comparing averaging modes, change Readout from Peak to RMS. Readout changes the amplitude scale of the spectrum. The frequencies remain in the same places.",
    ],
    check: "Check the block count and compare the height of the same peak after each change. Document both Averaging and Readout when comparing recordings.",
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
      "Use Analyze Filter when you want to study a frequency band. The example applies a 10–300 Hz band-pass and enables Remove mean. These settings help isolate vibration in that band and remove the average level from the signal.",
      "In the example, Z has a mean of about 1 g before filtering because the sensor measures gravity. With the filter active, the plot, statistics, FFT, and export use the processed values. The saved recording keeps the original samples.",
    ],
    check: "Check the filter shown in the toolbar and compare Mean and Max for Z before and after applying it.",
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
      "Open a recording with BPS data to link a point on the time plot with the corresponding position on the route. This helps when a peak in the measurement needs to be checked against where it happened.",
      "Playback advances the same cursor used by the plots and map. On the Android layout shown, open Recorder for the time plot and Map for the location. Both follow the same moment.",
    ],
    check: "Pause at an event and verify that the cursor time and map marker correspond. Note the speed or heading at that time if it helps explain the event.",
    terms: [
      ['Orange cursor', 'The current moment. The plots, values and map all use it.'],
      ['Playback speed', '1x is real time. You can choose up to 20x.'],
      ['Speed, heading and altitude', 'BPS values at the orange cursor.'],
    ],
  },
  'export-range': {
    about: [
      "Use this lesson to share one event or move it into a spreadsheet. Set C1 and C2 around the interval you want, then confirm that the export menu shows CSV (C1–C2). With no selection, the menu exports the current view.",
      "If an Analyze filter is active, the exported values are filtered. Check the toolbar before saving if the recipient needs the original values.",
    ],
    check: "Read the save message, then open the CSV from the recording folder and check the expected time interval.",
    terms: [
      ['CSV', 'A text file that programs such as Excel can open.'],
      ['MATLAB .mat', 'A data file for MATLAB.'],
      ['C1–C2 or View', 'The menu shows what will be exported: the selected range, or the part you see if there is no selection.'],
    ],
  },
  'choose-export': {
    about: [
      "Decide which channels the recipient needs before exporting. The example keeps Y and Z by hiding X in Statistics and turning on Only visible channels in Properties.",
      "That option remains enabled for later exports. Review both the visible axes and the option each time you want a different set of columns.",
    ],
    check: "Check the export message for 2 of 3 channels and open the file to verify that it contains a time column plus Y and Z.",
    terms: [
      ['Only visible channels', 'Exports only the axes shown on the plot. The time column is always included.'],
    ],
  },
  'csv-excel': {
    about: [
      "Match the column separator and decimal symbol to your spreadsheet settings. If numbers use a decimal comma, a semicolon separates columns without overlapping the decimal symbol. With decimal points, comma-separated columns are usually suitable.",
      "Column names add a header so you can identify the data. Keep Info lines when the spreadsheet needs recording metadata, or turn them off to start directly with the table.",
    ],
    check: "Open the exported CSV and verify that time and the channels appear in separate columns and that decimal values are read as numbers.",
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
      "Select a section with the vibration you want to study. A section with steady operating conditions gives a spectrum you can compare with the same condition in another recording. Use one axis at a time to tell which signal a labeled peak belongs to.",
      "The example shows a peak on Z near 261 Hz for the selected interval. Compare its frequency with known machine speeds or other measurements before assigning it to a source.",
    ],
    check: "Note the selected time range, axis, peak frequency, and FFT settings so you can reproduce the result.",
    terms: [
      ['Dominant frequency', 'The frequency with the highest peak in the FFT.'],
      ['Hz', 'Cycles per second. To compare Hz with a rotation speed in rpm, multiply Hz by 60.'],
      ['Δf', 'The distance between two neighboring FFT points, in Hz. It is shown on the FFT.'],
    ],
  },
  'measure-impact': {
    about: [
      "Select the entire impact, including the positive and negative parts of the pulse. Check Min and Max on every axis because the direction with the largest response may differ between impacts.",
      "To estimate the peak relative to the resting level, compare how far Min and Max are from that level and use the larger difference. Peak-to-peak measures the full span from Min to Max. A low sample rate may miss the highest point of a short pulse.",
    ],
    check: "Record the axis, resting level, Min, and Max. Check whether a filter was active so you can interpret the result later.",
    terms: [
      ['Min and Max', 'The lowest and highest values in the range. A large negative Min can also be the peak.'],
      ['Peak-peak', 'The difference between Max and Min. It is not the same as the peak of the impact.'],
      ['g', 'A unit of acceleration. 1 g is about 9.81 m/s².'],
    ],
  },
  'keyboard-shortcuts': {
    about: [
      "Use this reference while working in Windows. The groups follow the screen you are on because the same key can do different things. For example, Space controls measurement in Measure and route playback when you have a BPS recording open in Analyze.",
      "If a single-key shortcut does not respond while you are entering text, leave the text field and try again. The notes under each group tell you when its shortcuts are available.",
    ],
  },
};

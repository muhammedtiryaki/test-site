import type { SpecificationGroup } from './SpecificationGroups';

const sensors = ['Digital Capacitive', 'Piezoelectric', 'IMU'];
const sensorGroups = [
  {
    title: 'Resolution',
    rows: [
      ['Accelerometer', '20-bit', '16-bit', '14-bit'],
      ['Gyroscope', '–', '–', '16-bit'],
    ],
  },
  {
    title: 'Sampling & Measurement',
    rows: [
      ['Maximum sample rate', '4,000 Hz', '20,000 Hz', '100 Hz (fixed)'],
      ['Accelerometer range', '±10, ±20, ±40 g', '±25, ±50, ±100, ±200, ±500, ±1,000, ±2,000 g', '±16 g'],
      ['Gyroscope range', '–', '–', '125–2,000 °/s'],
      ['Magnetometer', '–', '–', '±1,300 µT (x, y) / ±2,500 µT (z). Resolution ~0.3 µT.'],
      ['IMU outputs', '–', '–', 'Acceleration, angular velocity and Euler angles'],
    ],
  },
  {
    title: 'Frequency & Filtering',
    rows: [
      ['±5% bandwidth', 'DC–535 Hz', '2,000 Hz', '–'],
      ['±10% bandwidth', 'DC–620 Hz', '3,000 Hz', '–'],
      ['3 dB bandwidth', 'DC–950 Hz', '5,000 Hz', '–'],
      ['Channel filtering', 'Low-pass cutoff at one-quarter of the sample rate. Supports static acceleration and tilt.', 'Sinc³ low-pass filter. The −3 dB bandwidth is about 26% of the sample rate.', '–'],
    ],
  },
];

export function VrSpecificationsTable() {
  return (
    <>
      <p className="mb-2 text-xs text-neutral-600 @min-[35rem]:hidden">Scroll sideways to compare all sensors.</p>
      <div role="region" aria-label="VR sensor specifications" tabIndex={0}
        className="relative overflow-x-auto rounded-2xl border border-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-600">
        <table className="w-full min-w-[35rem] table-fixed border-separate border-spacing-0 text-left text-sm leading-relaxed">
          <thead>
            <tr className="bg-[#F3F3F3] text-[#111315]">
              <th scope="col" className="sticky left-0 z-10 w-28 border-r border-neutral-200 bg-inherit px-3 py-3 font-semibold sm:w-[24%] sm:px-4">Specification</th>
              {sensors.map((sensor) => (
                <th key={sensor} scope="col" className="border-l border-neutral-200 px-3 py-3 font-semibold sm:px-4 [&:nth-child(2)]:border-l-0">{sensor}</th>
              ))}
            </tr>
          </thead>
          {sensorGroups.map(({ title, rows }) => (
            <tbody key={title}>
              <tr className="bg-[#F3F3F3]">
                <th colSpan={4} scope="rowgroup" className="border-t border-neutral-200 px-3 py-2.5 font-semibold text-[#111315] sm:px-4">
                  <span className="sticky left-3 sm:left-4">{title}</span>
                </th>
              </tr>
              {rows.map(([label, ...values]) => (
                <tr key={label} className="odd:bg-white even:bg-[#F7F7F7]">
                  <th scope="row" className="sticky left-0 z-10 border-t border-r border-neutral-200/80 bg-inherit px-3 py-2.5 align-top font-semibold text-[#111315] sm:px-4">{label}</th>
                  {values.map((value, index) => (
                    <td key={sensors[index]}
                      className="border-t border-l border-neutral-200/80 px-3 py-2.5 align-top text-neutral-700 tabular-nums sm:px-4 [&:nth-child(2)]:border-l-0">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </>
  );
}

export function VrRecorderSpecificationsTable({ title, entries }: SpecificationGroup) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-[#111315] sm:text-xl">{title}</h2>
      <div className="overflow-hidden rounded-2xl border border-neutral-200">
        <table aria-label={title} className="w-full table-fixed border-collapse text-left text-sm leading-relaxed">
          <tbody>
            {entries.map(([label, value]) => (
              <tr key={label} className="border-t border-neutral-200/80 odd:bg-[#F7F7F7] even:bg-white first:border-t-0">
                <th scope="row" className="w-[38%] border-r border-neutral-200/80 px-3 py-2.5 align-top font-semibold text-[#111315] sm:w-[24%] sm:px-4">{label}</th>
                <td className="px-3 py-2.5 align-top text-neutral-700 tabular-nums sm:px-4">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

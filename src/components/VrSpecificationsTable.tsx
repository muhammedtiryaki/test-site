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

export function VrSpecificationsTable({ recorderGroups }: { recorderGroups: readonly SpecificationGroup[] }) {
  const groups = [...sensorGroups, ...recorderGroups.map(({ title, entries }) => ({ title, rows: entries }))];

  return (
    <>
      <p className="mb-2 text-xs text-neutral-600 @min-[35rem]:hidden">Scroll to see all sensor columns.</p>
      <div role="region" aria-label="VR technical specifications table" tabIndex={0}
        className="relative overflow-x-auto rounded-xl border border-neutral-200">
        <table className="w-full min-w-[35rem] table-fixed border-separate border-spacing-0 text-left text-sm">
          <thead>
            <tr className="bg-[#F6F6F6]">
              <th scope="col" className="sticky left-0 z-10 w-28 bg-inherit px-3 py-3 sm:w-[24%] sm:px-4">Specification</th>
              {sensors.map((sensor) => <th key={sensor} scope="col" className="px-3 py-3 sm:px-4">{sensor}</th>)}
            </tr>
          </thead>
          {groups.map(({ title, rows }) => (
            <tbody key={title}>
              <tr className="bg-[#F6F6F6]">
                <th colSpan={4} scope="rowgroup" className="border-t border-neutral-200 px-3 py-2 text-xs font-semibold sm:px-4">
                  <span className="sticky left-3">{title}</span>
                </th>
              </tr>
              {rows.map(([label, ...values]) => (
                <tr key={label} className="odd:bg-white even:bg-[#FAFAFA]">
                  <th scope="row" className="sticky left-0 z-10 border-t border-neutral-100 bg-inherit px-3 py-2.5 align-top font-medium sm:px-4">{label}</th>
                  {values.map((value, index) => (
                    <td key={sensors[index]} colSpan={values.length === 1 ? sensors.length : undefined}
                      className="border-t border-neutral-100 px-3 py-2.5 align-top text-neutral-700 sm:px-4">{value}</td>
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

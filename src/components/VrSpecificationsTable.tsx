const sensors = ['Digital Capacitive', 'Piezoelectric', 'IMU'];
const groups = [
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
      ['Maximum sample rate', '4,000 Hz', '21,333 Hz*', '100 Hz (fixed)'],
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
  {
    title: 'Housing & Mounting',
    rows: [
      ['Housing material', 'Aluminum / Stainless Steel'],
      ['Dimensions (L × W × T)', '48 × 48 × 22 mm (800 mAh) / 48 × 48 × 30 mm (1,600 mAh)'],
      ['Weight (without cable)', '72 g (800 mAh) / 100 g (1,600 mAh)'],
      ['Ingress protection', 'IP20 (contact us for more)'],
      ['Operating temperature', '−10 °C to +55 °C'],
      ['Shock limit', '+2,500 g'],
      ['Mounting', 'Adhesive or M3 screw holes'],
    ],
  },
  {
    title: 'Power & Storage',
    rows: [
      ['Battery', '800 mAh or 1,600 mAh'],
      ['Onboard storage', '16 GB or 32 GB'],
      ['Charging & data transfer', 'USB Type‑C · 5 V charging'],
    ],
  },
];

export function VrSpecificationsTable() {
  return (
    <>
      <p className="mb-2 text-xs text-neutral-600 sm:hidden">Swipe to see all sensor columns.</p>
      <div role="region" aria-label="VR sensor specifications" tabIndex={0}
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
                <tr key={label} className="bg-white">
                  <th scope="row" className="sticky left-0 z-10 border-t border-neutral-100 bg-inherit px-3 py-2.5 align-top font-medium sm:px-4">{label}</th>
                  {values.map((value, index) => (
                    <td key={sensors[index]} colSpan={values.length === 1 ? 3 : undefined}
                      className="border-t border-neutral-100 px-3 py-2.5 align-top text-neutral-700 sm:px-4">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-3 text-xs text-neutral-600">
        *Hardware limit from the user guide. The <a href="https://dynadaq.com/collections/vr" className="underline">online catalog</a> lists piezoelectric models at 20,000 Hz.
      </p>
    </>
  );
}

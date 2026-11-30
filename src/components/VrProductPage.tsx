import { DOWNLOAD_ITEMS, DYNADAQ_IMAGES } from '../data/dynadaqData';
import { ProductOverviewIntro, ProductPageLayout, productOverviewBlock, productSectionHeading as heading, productSectionLinks, type ProductView } from './ProductPageLayout';
import { SmartImage } from './SmartImage';
import { SpecificationGroups, type SpecificationGroup } from './SpecificationGroups';
import { VrSpecificationsTable } from './VrSpecificationsTable';
import { VrComparison } from './VrComparison';
import { VrGallery } from './VrGallery';
import { ProductSpecSummary } from './ProductSpecSummary';

const datasheet = DOWNLOAD_ITEMS.find(({ id }) => id === 'vr-datasheet')?.href;
const userGuide = DOWNLOAD_ITEMS.find(({ id }) => id === 'vr-user-guide')?.href;
const documents = [
  { label: 'VR Datasheet (PDF)', url: datasheet },
  { label: 'VR User Guide', url: userGuide },
  { label: 'Mechanical Dimensions (PDF)', url: datasheet && datasheet + '#page=2' },
];

const features = [
  ['Triaxial measurement', 'Record vibration and shocks on three axes.'],
  ['Three sensor options', 'Digital capacitive (±10 g to ±40 g, up to 4,000 Hz), piezoelectric (±25 g to ±2,000 g, up to 20,000 Hz) and an IMU (±16 g, 100 Hz) with acceleration, angular velocity and Euler-angle outputs.'],
  ['Standalone recording', 'Start immediately on activation or capture events above a configured acceleration threshold.'],
  ['Online monitoring', 'Watch measurements remotely while the device is running, in addition to recording to onboard storage.'],
  ['Works with DynaDAQ ONE', 'Configure, monitor and analyze VR data in the same DynaDAQ ONE workflow used across the DynaDAQ platform.'],
  ['Onboard storage and battery', 'Choose 16 or 32 GB storage and an 800 or 1,600 mAh battery for long, unattended recordings.'],
  ['USB Type-C', 'Configure, charge and transfer data over USB. Export recordings as CSV, TXT or MAT.'],
  ['Compact and ready to use', 'Aluminum enclosure (IP20) mounted with adhesive or M3 screws. Factory-calibrated, with the calibration certificate stored on the device.'],
];

const platform = [
  ['Record', 'Log standalone to onboard storage, continuously or on an acceleration trigger.'],
  ['Monitor', 'Follow live measurements online while the recorder is running.'],
  ['Analyze', 'Open the data in DynaDAQ ONE to view time signals and FFT, filter and export CSV, TXT or MAT.'],
];

const applications = [
  'Machine and structural health monitoring',
  'Shock and impact testing',
  'Shipping and transport monitoring',
  'Vehicle ride and road testing',
  'Long-term and unattended vibration monitoring',
  'Low-frequency motion and tilt monitoring',
  'Environmental testing',
  'Sensor and location selection before a wired system is installed',
];

const sensorSummary = [
  ['Digital capacitive', '±10, ±20, ±40 g', 'Up to 4,000 Hz', '20-bit'],
  ['Piezoelectric', '±25 to ±2,000 g', 'Up to 20,000 Hz', '16-bit'],
  ['IMU', '±16 g · 125–2,000 °/s', '100 Hz (fixed)', '14-bit'],
];

const detailGroups: SpecificationGroup[] = [
  { title: 'Recording and files', entries: [
    ['Recording modes', 'Continuous or acceleration-triggered'],
    ['Storage', '16 GB or 32 GB internal storage'],
    ['File handling', 'Numbered recording projects with approximately 1 GB parts for long recordings'],
    ['Analysis and export', 'DynaDAQ ONE · CSV, TXT and MAT'],
  ] },
  { title: 'Power and recording time', entries: [
    ['Battery options', '800 mAh or 1,600 mAh rechargeable battery'],
    ['At 125 Hz', 'Up to 30 h (800 mAh) or 60 h (1,600 mAh)'],
    ['At 4,000 Hz', 'Up to 24 h (800 mAh) or 48 h (1,600 mAh)'],
    ['Test condition', 'Continuous recording on a fully charged battery at approximately 25 °C'],
  ] },
  { title: 'Mechanical and environmental', entries: [
    ['800 mAh model', '48 × 48 × 22 mm · 72 g without cable'],
    ['1,600 mAh model', '48 × 48 × 30 mm · 100 g without cable'],
    ['Mounting', 'Adhesive or M3 screws. The user guide recommends 0.6 N·m on aluminum.'],
    ['Operating temperature', '−10 °C to +55 °C'],
  ] },
  { title: 'Interface and calibration', entries: [
    ['Connector', 'USB Type-C for configuration, charging and data transfer'],
    ['Charging source', 'Standard 5 V USB'],
    ['Data access', 'Standard USB storage'],
    ['Calibration', 'Factory-calibrated, with a PDF calibration certificate on the device'],
  ] },
];

interface VrProductPageProps {
  onCompare: () => void;
  onOverview: (sectionId: string) => void;
  onSpecifications: () => void;
  view: ProductView;
}

const headings: Record<ProductView, [string, string]> = {
  overview: ['VR – Vibration Recorder', 'Standalone triaxial vibration and shock recording'],
  specifications: ['VR – Technical Specifications', 'Measurement, recording and hardware specifications'],
  compare: ['Compare VR Models', 'Vibration Recorder Family'],
};

export function VrProductPage({ onCompare, onOverview, onSpecifications, view }: VrProductPageProps) {
  const [title, subtitle] = headings[view];
  return (
    <ProductPageLayout
      title={title}
      subtitle={subtitle}
      navigationLabel="VR page sections and documents"
      sections={[
        ...productSectionLinks([['vr-overview', 'Overview']], view, onOverview),
        ['compare', 'Compare models', onCompare], ['specifications', 'Specifications', onSpecifications],
      ]}
      currentSection={view === 'overview' ? 'vr-overview' : view}
      documents={documents}
    >
      {view === 'compare' && <VrComparison />}
      {view === 'specifications' && (
        <div className="space-y-8">
          <section aria-labelledby="vr-hardware-details">
            <h2 id="vr-hardware-details" className={heading + ' mb-4'}>Recorder Details</h2>
            <SpecificationGroups groups={detailGroups} />
          </section>
          <section aria-labelledby="vr-sensor-specifications">
            <h2 id="vr-sensor-specifications" className={heading + ' mb-4'}>Sensor Specifications</h2>
            <VrSpecificationsTable />
          </section>
        </div>
      )}
      {view === 'overview' && <>
      <section id="vr-overview" aria-label="Overview" tabIndex={-1} className="scroll-mt-28 pb-8 sm:pb-9">
        <ProductOverviewIntro image={DYNADAQ_IMAGES.heroVrFamily} alt="DynaDAQ VR vibration recorder">
          <p>Mount the self-contained DynaDAQ VR directly on machinery, a vehicle or a shipment to measure vibration and shock under real operating conditions. The recorder saves data to onboard storage for analysis after the test.</p>
          <p>Choose a digital capacitive or piezoelectric configuration to suit the motion and frequencies you need to capture. Record standalone to onboard storage, or monitor measurements online and manage the device with DynaDAQ ONE.</p>
        </ProductOverviewIntro>
        <ProductSpecSummary items={[
          ['Digital capacitive', '±10–40 g · 4 kHz'],
          ['Piezoelectric', '±25–2,000 g · 20 kHz'],
          ['Onboard storage', '16 / 32 GB'],
          ['Battery options', '800 / 1,600 mAh'],
        ]} />
        <div className={productOverviewBlock + ' lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center'}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Features</h3>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-600 marker:text-[#f37421]">
              {features.map(([label, text]) => <li key={label}><strong className="text-[#111315]">{label}.</strong> {text}</li>)}
            </ul>
          </div>
          <figure className="rounded-xl bg-[#F7F7F7] p-4 outline-1 -outline-offset-1 outline-black/10">
            <SmartImage src={DYNADAQ_IMAGES.vr800Face} alt="DynaDAQ VR top face with the X, Y and Z axis markings" className="mx-auto h-64 w-auto max-w-full object-contain" />
            <figcaption className="mt-2 text-center text-xs text-neutral-600">VR · 800 mAh version</figcaption>
          </figure>
        </div>
        <div className={productOverviewBlock}>
          <h3 className="text-xl font-semibold tracking-tight">Photos</h3>
          <VrGallery />
        </div>
        <div className={productOverviewBlock + ' lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center'}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Record, monitor and analyze with DynaDAQ ONE</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">One workflow from setup to results. Configure the VR, watch it live and analyze the recorded data in the same application.</p>
            <ul className="mt-4 space-y-3">
              {platform.map(([label, text]) => (
                <li key={label} className="border-l-2 border-[#f37421] pl-3 text-sm leading-relaxed text-neutral-600">
                  <strong className="block text-[#111315]">{label}</strong>{text}
                </li>
              ))}
            </ul>
          </div>
          <SmartImage src={DYNADAQ_IMAGES.oneMeasureCombined} alt="DynaDAQ ONE measuring vibration with a live time signal and FFT"
            className="w-full rounded-xl outline-1 -outline-offset-1 outline-black/10" />
        </div>
        <div className={productOverviewBlock}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Applications</h3>
            <ul className="mt-4 list-disc gap-x-10 space-y-2.5 pl-5 text-sm text-neutral-700 marker:text-[#f37421] sm:columns-2">
              {applications.map((application) => <li key={application}>{application}</li>)}
            </ul>
          </div>
        </div>
        <div className={productOverviewBlock}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
            <div>
            <h3 className="text-xl font-semibold tracking-tight">Power and recording time</h3>
            <dl className="mt-4 divide-y divide-neutral-200 text-sm">
              {detailGroups[1].entries.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 py-2.5">
                  <dt className="font-medium text-[#111315]">{label}</dt>
                  <dd className="text-neutral-700">{value}</dd>
                </div>
              ))}
            </dl>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[[DYNADAQ_IMAGES.vr800Side, '800 mAh', '22 mm high'], [DYNADAQ_IMAGES.vr1600Side, '1,600 mAh', '30 mm high']].map(([src, label, height]) => (
                <figure key={label} className="rounded-xl bg-[#F7F7F7] p-3 outline-1 -outline-offset-1 outline-black/10">
                  <SmartImage src={src} alt={`DynaDAQ VR ${label} side view`} className="mx-auto h-28 w-auto max-w-full object-contain sm:h-36" />
                  <figcaption className="mt-2 text-center text-xs text-neutral-600"><strong className="text-[#111315]">{label}</strong> · {height}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-7 border-t border-neutral-200 pt-7">
            <h3 className="text-xl font-semibold tracking-tight">Sensor specifications</h3>
            <div role="region" aria-label="Sensor specifications summary" tabIndex={0} className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[26rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs text-neutral-600">
                    <th scope="col" className="py-2 pr-3 font-medium">Sensor</th>
                    <th scope="col" className="py-2 pr-3 font-medium">Range</th>
                    <th scope="col" className="py-2 pr-3 font-medium">Max. rate</th>
                    <th scope="col" className="py-2 font-medium">Resolution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  {sensorSummary.map(([sensor, range, rate, resolution]) => (
                    <tr key={sensor}>
                      <th scope="row" className="py-2.5 pr-3 font-medium text-[#111315]">{sensor}</th>
                      <td className="py-2.5 pr-3">{range}</td>
                      <td className="py-2.5 pr-3">{rate}</td>
                      <td className="py-2.5">{resolution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" onClick={onSpecifications}
              className="mt-3 text-sm font-semibold text-[#c95a10] hover:underline">Full specifications →</button>
          </div>
        </div>
      </section>

      </>}
    </ProductPageLayout>
  );
}

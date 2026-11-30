import { DOWNLOAD_ITEMS, DYNADAQ_IMAGES } from '../data/dynadaqData';
import { ProductOverviewIntro, ProductPageLayout, productOverviewBlock, productSectionHeading as heading, productSectionLinks, type ProductView } from './ProductPageLayout';
import { SmartImage } from './SmartImage';
import { SpecificationGroups, type SpecificationGroup } from './SpecificationGroups';
import { VrSpecificationsTable } from './VrSpecificationsTable';
import { VrComparison } from './VrComparison';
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
  ['Digital capacitive and piezoelectric options', 'Capture low-frequency motion or higher-frequency vibration and impacts.'],
  ['Standalone recording', 'Log continuously or capture events above a configured acceleration threshold.'],
  ['Onboard storage and battery', 'Choose 16 or 32 GB storage and an 800 or 1,600 mAh battery.'],
  ['USB Type-C and VR STUDIO', 'Review recordings and export data as CSV, TXT or MAT.'],
];

const applications = [
  'Machine and structural health monitoring',
  'Shock and impact testing',
  'Shipping and transport monitoring',
  'Vehicle ride and road testing',
  'Long-term vibration monitoring',
];

const detailGroups: SpecificationGroup[] = [
  { title: 'Recording and files', entries: [
    ['Recording modes', 'Continuous or acceleration-triggered'],
    ['Storage', '16 GB or 32 GB internal storage'],
    ['File handling', 'Numbered recording projects with approximately 1 GB parts for long recordings'],
    ['Analysis and export', 'VR STUDIO · CSV, TXT and MAT'],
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
        <ProductOverviewIntro image={DYNADAQ_IMAGES.signatureProductVr} alt="DynaDAQ VR vibration recorder">
          <p>Mount the self-contained DynaDAQ VR directly on machinery, a vehicle or a shipment to measure vibration and shock under real operating conditions. The recorder saves data to onboard storage for analysis after the test.</p>
          <p>Choose a digital capacitive or piezoelectric configuration to suit the motion and frequencies you need to capture.</p>
        </ProductOverviewIntro>
        <ProductSpecSummary items={[
          ['Digital capacitive sampling', 'Up to 4,000 Hz'],
          ['Piezoelectric measurement range', 'Up to ±2,000 g'],
          ['Onboard storage', '16 / 32 GB'],
          ['Battery options', '800 / 1,600 mAh'],
        ]} />
        <div className="mt-5 overflow-hidden rounded-xl bg-[#F7F7F7] outline-1 -outline-offset-1 outline-black/10">
          <SmartImage src={DYNADAQ_IMAGES.heroVrFamily} alt="Two DynaDAQ VR recorders showing the sensor face and USB Type-C port"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]" />
        </div>
        <div className="mt-7 border-t border-neutral-200 pt-7">
          <h3 className="text-xl font-semibold tracking-tight">Features</h3>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-600 marker:text-[#f37421]">
            {features.map(([label, text]) => <li key={label}><strong className="text-[#111315]">{label}.</strong> {text}</li>)}
          </ul>
        </div>
        <div className={productOverviewBlock + ' sm:grid-cols-2 sm:items-center'}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Applications</h3>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm text-neutral-700 marker:text-[#f37421]">
              {applications.map((application) => <li key={application}>{application}</li>)}
            </ul>
          </div>
          <SmartImage src={DYNADAQ_IMAGES.appShock} alt="Laboratory shock test equipment"
            className="aspect-[4/3] w-full rounded-xl object-cover" />
        </div>
      </section>

      </>}
    </ProductPageLayout>
  );
}

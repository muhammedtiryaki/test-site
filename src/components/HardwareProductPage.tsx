import { DOWNLOAD_ITEMS, DYNADAQ_IMAGES } from '../data/dynadaqData';
import { ProductOverviewIntro, ProductPageLayout, productOverviewBlock, productSectionLinks, type ProductView } from './ProductPageLayout';
import { SmartImage } from './SmartImage';
import type { SpecificationGroup } from './SpecificationGroups';
import { ProductSpecSummary } from './ProductSpecSummary';
import { ProductGallery } from './ProductGallery';
import { VrRecorderSpecificationsTable } from './VrSpecificationsTable';

type HardwareFamily = 'bps' | 'vdl' | 'usb';
const photoBase = import.meta.env.BASE_URL + 'dynadaq/';
const photos = (prefix: string, count: number) => Array.from({ length: count }, (_, i) => `${photoBase}${prefix}-photo-${i + 1}.webp`);
const bpsDatasheet = DOWNLOAD_ITEMS.find(({ id }) => id === 'bps-datasheet')?.href;

const hardware = {
  bps: {
    title: 'BPS – Basic Performance System',
    subtitle: 'GNSS positioning and performance measurements',
    description: 'Record position, speed and distance with GPS, GLONASS and Galileo. Choose a 25 or 50 Hz BPS model to match the update rate your test requires.',
    image: DYNADAQ_IMAGES.prodBps,
    applicationImage: DYNADAQ_IMAGES.appTransport,
    applicationAlt: 'Transport and logistics operations',
    introduction: 'Update rates and positioning performance by BPS model.',
    photos: photos('bps', 4),
    paragraphs: [
      'The BPS receives GPS, GLONASS and Galileo signals and reports distance, speed, heading, altitude and position in real time. Heading accuracy is 0.3° and horizontal accuracy ranges from 1.7 to 2.0 m depending on the model.',
      'Choose BPS-25 or BPS-50 for 25 or 50 Hz update rates. An external GNSS antenna and a USB cable are included, and the BPS works with DynaDAQ ONE on Windows and Android.',
    ],
    oneImage: DYNADAQ_IMAGES.oneBpsMeasure,
    oneAlt: 'DynaDAQ ONE showing BPS position, speed and heading on a map',
    oneNote: 'Example: BPS view in Measure.',
    oneSteps: [
      ['Configure', 'Set up the BPS from the Setup screen in DynaDAQ ONE.'],
      ['Monitor online', 'Follow position, speed, heading, altitude and distance live on a map.'],
      ['Analyze', 'Review the collected data in DynaDAQ ONE and export it for further analysis.'],
    ],
    summary: [
      ['GNSS update rates', '25 / 50 Hz'],
      ['Horizontal accuracy by model', '1.7–2.0 m'],
      ['Heading accuracy', '0.3°'],
      ['Interface and power', 'USB'],
    ] as const,
    features: [
      'GPS, GLONASS and Galileo positioning at 25 Hz or 50 Hz, depending on model',
      'Real-time distance, speed, heading, altitude and position measurements',
      'External GNSS antenna and USB cable included',
      'DynaDAQ One integration on Windows and Android',
    ],
    applications: [
      'Vehicle tracking and fleet management', 'ADAS and autonomous driving tests', 'Mobile mapping and GIS',
      'Industrial asset tracking', 'Timing and synchronization', 'UAV navigation', 'Sports and outdoor tracking',
      'Structural health and geophysical research', 'High-dynamic vehicle testing', 'Environmental testing',
    ],
    documents: [
      { label: 'BPS Datasheet (PDF)', url: bpsDatasheet },
      { label: 'BPS User Guide' },
      { label: 'Mechanical Dimensions (PDF)', url: bpsDatasheet && bpsDatasheet + '#page=2' },
    ],
  },
  vdl: {
    title: 'VDL – Vehicle Data Logger',
    subtitle: 'Synchronized GPS, CAN and acceleration recording',
    description: 'Capture vehicle position, speed, bus traffic and three-axis acceleration with a single logger. Save synchronized recordings to an SD card for offline analysis.',
    image: DYNADAQ_IMAGES.prodVdl,
    applicationImage: DYNADAQ_IMAGES.appVibration,
    applicationAlt: 'Automotive test and inspection work',
    introduction: 'GPS, CAN bus, accelerometer and storage specifications.',
    photos: photos('vdl', 5),
    paragraphs: [
      'A GPS receiver with 25 Hz NMEA output, two independent CAN 2.0 / CAN FD inputs and a built-in ±8 g three-axis accelerometer all log into one synchronized recording. Configurable CAN ID filtering keeps only the messages you need.',
      'Recordings are saved to a removable SD card for offline analysis. Power the logger from a 12 V vehicle supply or USB, and set it up and analyze the data with DynaDAQ ONE.',
    ],
    oneImage: DYNADAQ_IMAGES.oneAnalyzeOverview,
    oneAlt: 'DynaDAQ ONE analyzing recorded data',
    oneNote: 'Example: a DynaDAQ-VR recording.',
    oneSteps: [
      ['Configure', 'Set up the VDL from the Setup screen in DynaDAQ ONE.'],
      ['Analyze', 'Open the synchronized GPS, CAN and acceleration recordings in DynaDAQ ONE and export them for further analysis.'],
    ],
    summary: [
      ['GPS update rate', '25 Hz'],
      ['CAN / CAN FD inputs', '2 channels'],
      ['Accelerometer range', '±8 g'],
      ['Removable storage', 'SD card'],
    ] as const,
    features: [
      '25 Hz GPS output in NMEA format',
      'Two independent CAN 2.0 / CAN FD inputs with configurable CAN ID filtering',
      'Built-in 3-axis MEMS accelerometer with ±8 g measurement range',
      'Synchronized logging to a removable SD card for offline analysis',
    ],
    applications: [
      'Automotive testing and validation', 'Vehicle dynamics analysis', 'Vehicle performance analysis',
      'Automotive research and development', 'Field data acquisition and analysis',
    ],
    documents: [
      { label: 'VDL Datasheet (PDF)' },
      { label: 'VDL User Guide' },
      { label: 'Mechanical Dimensions' },
    ],
  },
  usb: {
    title: 'USB Accelerometer',
    subtitle: 'Triaxial acceleration measurement over a direct USB connection',
    description: 'A compact, high-resolution MEMS capacitive sensor that measures and records 3-axis acceleration and temperature, with no external data acquisition system.',
    image: photoBase + 'usb-sensor-closeup.webp',
    applicationImage: DYNADAQ_IMAGES.appVibration,
    applicationAlt: 'Vibration measurement',
    introduction: 'Measurement, electrical and mechanical specifications.',
    photos: [photoBase + 'usb-sensor-closeup.webp', photoBase + 'usb-sensor-cable.webp', photoBase + 'usb-sensor-back.webp', photoBase + 'usb-sensor-wide.webp'],
    paragraphs: [
      'Resolution reaches 4 μg, measurement ranges are selectable from ±2 g to ±40 g and sampling rates go up to 4000 SPS. It suits vibration testing, condition monitoring, industrial measurements and data analysis.',
      'The 8 g model can be configured to ±2, ±4 or ±8 g, and the 40 g model to ±10, ±20 or ±40 g. DynaDAQ ONE visualizes, records, analyzes and exports the measurement data.',
    ],
    oneImage: DYNADAQ_IMAGES.oneAccMeasure,
    oneAlt: 'DynaDAQ ONE showing live accelerometer signals',
    oneNote: 'Example: accelerometer view in Measure.',
    oneSteps: [
      ['Configure', 'Set up the accelerometer from the Setup screen in DynaDAQ ONE.'],
      ['Monitor online', 'Watch the triaxial acceleration data in real time over USB.'],
      ['Analyze', 'Review the recorded data in DynaDAQ ONE and export it for further analysis.'],
    ],
    summary: [
      ['Measurement range', '±2 g to ±40 g'],
      ['Sample rate', 'Up to 4000 SPS'],
      ['Resolution', 'Up to 4 μg'],
      ['Interface', 'USB Type-C / USB-A'],
    ] as const,
    features: [
      'Simultaneous measurement of acceleration on three axes and temperature',
      'Configurable measurement ranges on the 8 g and 40 g models',
      'Direct USB connectivity without an external data acquisition system',
      'Anodized aluminum housing',
      'DynaDAQ One integration',
    ],
    applications: [
      'General industrial test and measurement', 'Condition monitoring', 'Robotics and automation', 'Tilt sensing',
    ],
    documents: [
      { label: 'USB Accelerometer Datasheet (PDF)' },
      { label: 'USB Accelerometer User Guide' },
      { label: 'Mechanical Dimensions' },
    ],
  },
};

const bpsModels = ['BPS-25', 'BPS-50'];
const bpsModelSpecifications = [
  ['Update rate', '25 Hz', '50 Hz'],
  ['Velocity accuracy (RMS)', '0.05 m/s', '0.08 m/s'],
  ['Horizontal accuracy', '2.0 m', '1.7 m'],
  ['Hot start', '2 s', '2 s'],
  ['Cold start', '26 s', '25 s'],
];

const details: Record<HardwareFamily, SpecificationGroup[]> = {
  usb: [
    { title: 'Measurement', entries: [
      ['Measurement range, 8 g model', '±2 g, ±4 g or ±8 g (configurable)'],
      ['Measurement range, 40 g model', '±10 g, ±20 g or ±40 g (configurable)'],
      ['Sensor technology', 'Capacitive MEMS'],
      ['Accelerometer axes', 'X, Y, Z'],
      ['Sample rate', '1 to 4000 SPS (customizable)'],
      ['Noise density (±10 g)', '75 μg/√Hz'],
      ['Noise density (±40 g)', '90 μg/√Hz'],
      ['Frequency range (±5%)', 'DC to 535 Hz'],
      ['Frequency range (±10%)', 'DC to 620 Hz'],
      ['Frequency range (−3 dB)', 'DC to 950 Hz'],
    ] },
    { title: 'Hardware and environment', entries: [
      ['USB connector', 'USB Type-C / USB-A'],
      ['Operating voltage', '5 V to 16 V'],
      ['Operating temperature', '−40 °C to +85 °C'],
      ['Housing material', 'Anodized aluminum'],
      ['Weight (without cable)', '80 g'],
    ] },
  ],
  bps: [
    { title: 'GNSS and measurement', entries: [
      ['Navigation systems', 'GPS, GLONASS and Galileo'],
      ['Heading accuracy', '0.3°'],
      ['Maximum velocity', '500 m/s'],
    ] },
    { title: 'Hardware and environment', id: 'hardware-dimensions', entries: [
      ['Operating temperature', '−40 °C to +85 °C'],
      ['Interface and power', 'USB'],
      ['Dimensions (L × W × T)', '47.5 × 47.5 × 23.4 mm'],
      ['Weight', '70 g'],
      ['Housing material', 'Aluminum'],
    ] },
  ],
  vdl: [
    { title: 'Positioning', entries: [
      ['GPS update rate', '25 Hz'],
      ['GPS output protocol', 'NMEA'],
    ] },
    { title: 'CAN networks', entries: [
      ['CAN inputs', '2 independent channels (CAN1 and CAN2)'],
      ['Supported protocols', 'CAN 2.0 / CAN FD'],
      ['Maximum CAN bit rate', '1 Mbit/s'],
      ['Maximum CAN FD data rate', '2 Mbit/s'],
      ['Message filtering', 'Configurable CAN ID and ID range filtering'],
    ] },
    { title: 'Acceleration', entries: [
      ['Sensor', '3-axis MEMS (X, Y, Z)'],
      ['Range', '±8 g'],
      ['Resolution', '12-bit (full-resolution mode)'],
      ['Sensitivity', '3.9 mg/LSB (typical)'],
    ] },
    { title: 'Recording and power', entries: [
      ['Logged signals', 'Synchronized GPS, CAN/CAN FD and acceleration'],
      ['Storage', 'Removable SD card'],
      ['Configuration and data access', 'USB and offline analysis from SD card'],
      ['Power', '12 V vehicle supply or USB'],
    ] },
  ],
};

function BpsModelSpecifications() {
  return (
    <div role="region" aria-label="BPS model specifications" tabIndex={0}
      className="relative overflow-x-auto rounded-2xl border border-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-600">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm leading-relaxed">
        <thead>
          <tr className="bg-[#F3F3F3] text-[#111315]">
            <th scope="col" className="w-[38%] border-r border-neutral-200 px-3 py-3 font-semibold sm:w-[24%] sm:px-4">Specification</th>
            {bpsModels.map((column) => (
              <th key={column} scope="col" className="border-l border-neutral-200 px-3 py-3 font-semibold sm:px-4 [&:nth-child(2)]:border-l-0">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bpsModelSpecifications.map(([label, ...values]) => (
            <tr key={label} className="odd:bg-white even:bg-[#F7F7F7]">
              <th scope="row" className="border-t border-r border-neutral-200/80 px-3 py-2.5 align-top font-semibold text-[#111315] sm:px-4">{label}</th>
              {values.map((value, index) => (
                <td key={bpsModels[index]}
                  className="border-t border-l border-neutral-200/80 px-3 py-2.5 align-top text-neutral-700 tabular-nums sm:px-4 [&:nth-child(2)]:border-l-0">{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GroupedSpecifications({ name, groups }: { name: string; groups: SpecificationGroup[] }) {
  return (
    <div role="region" aria-label={name + ' specifications'} tabIndex={0}
      className="relative overflow-x-auto rounded-2xl border border-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-600">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm leading-relaxed">
        <thead>
          <tr className="bg-[#F3F3F3] text-[#111315]">
            <th scope="col" className="w-[38%] border-r border-neutral-200 px-3 py-3 font-semibold sm:w-[24%] sm:px-4">Specification</th>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">{name}</th>
          </tr>
        </thead>
        {groups.map(({ title, entries }) => (
          <tbody key={title}>
            <tr className="bg-[#F3F3F3]">
              <th colSpan={2} scope="rowgroup" className="border-t border-neutral-200 px-3 py-2.5 font-semibold text-[#111315] sm:px-4">{title}</th>
            </tr>
            {entries.map(([label, value]) => (
              <tr key={label} className="odd:bg-white even:bg-[#F7F7F7]">
                <th scope="row" className="border-t border-r border-neutral-200/80 px-3 py-2.5 align-top font-semibold text-[#111315] sm:px-4">{label}</th>
                <td className="border-t border-neutral-200/80 px-3 py-2.5 align-top text-neutral-700 tabular-nums sm:px-4">{value}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

interface HardwareProductPageProps {
  onShop: () => void;
  family: HardwareFamily;
  onCompare?: () => void;
  onOverview: (sectionId: string) => void;
  onSpecifications: () => void;
  onOpenOne: () => void;
  view: ProductView;
}

export function HardwareProductPage({ onShop, family, onCompare, onOverview, onSpecifications, onOpenOne, view }: HardwareProductPageProps) {
  const product = hardware[family];
  const name = family === 'usb' ? 'USB Accelerometer' : family.toUpperCase();
  const compareLink = onCompare ? [['compare', 'Compare models', onCompare] as const] : [];
  const [overviewLink] = productSectionLinks([['product-overview', 'Overview']], view, onOverview);
  const titles: Record<ProductView, string> = {
    overview: product.title,
    specifications: name + ' – Technical Specifications',
    compare: `Compare ${name} Models`,
  };
  return (
    <ProductPageLayout title={titles[view]}
      subtitle={view === 'overview' ? product.subtitle : product.introduction}
      headingPlacement={view === 'overview' ? 'custom' : 'content'}
      navigationLabel={name + ' page sections and documents'} documents={product.documents}
      sections={[overviewLink, ['specifications', 'Specifications', onSpecifications], ...compareLink, ['shop', 'Shop', onShop]]}
      currentSection={view === 'overview' ? 'product-overview' : view}>
      {view === 'compare' && <BpsModelSpecifications />}
      {view === 'specifications' && (
        <div className="space-y-7 sm:space-y-9">
          {family === 'bps' ? <BpsModelSpecifications /> : <GroupedSpecifications name={name} groups={details[family]} />}
          {family === 'bps' && details.bps.map(({ id, ...group }) => (
            <div key={group.title} id={id} tabIndex={id ? -1 : undefined} className="scroll-mt-28">
              <VrRecorderSpecificationsTable {...group} />
            </div>
          ))}
        </div>
      )}
      {view === 'overview' && <>
      <section id="product-overview" aria-label="Overview" tabIndex={-1} className="scroll-mt-28 pb-8 sm:pb-9">
        <ProductOverviewIntro title={product.title} subtitle={product.subtitle} media={<ProductGallery name={name} variants={[{ id: family, label: name, images: product.photos }]} />}>
          <p>{product.description}</p>
          {product.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </ProductOverviewIntro>
        <ProductSpecSummary items={product.summary} />
        <div className={productOverviewBlock}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Features</h3>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-600 marker:text-[#f37421]">
              {product.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        </div>
        <div className={productOverviewBlock}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Applications</h3>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm text-neutral-700 marker:text-[#f37421]">
              {product.applications.map((application) => <li key={application}>{application}</li>)}
            </ul>
          </div>
        </div>
        <div className={productOverviewBlock + ' lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center'}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{product.oneSteps.map(([label]) => label).join(', ').replace(/, ([^,]*)$/, ' and $1')} with DynaDAQ ONE</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">One workflow from setup to results in the same application.</p>
            <button type="button" onClick={onOpenOne}
              className="mt-2 text-sm font-semibold text-[#f37421] hover:underline">Explore the DynaDAQ ONE software →</button>
            <ul className="mt-4 space-y-3">
              {product.oneSteps.map(([label, text]) => (
                <li key={label} className="border-l-2 border-[#f37421] pl-3 text-sm leading-relaxed text-neutral-600">
                  <strong className="block text-[#111315]">{label}</strong>{text}
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <SmartImage src={product.oneImage} alt={product.oneAlt} className="w-full rounded-xl outline-1 -outline-offset-1 outline-black/10" />
            <figcaption className="mt-2 text-xs text-neutral-500">{product.oneNote}</figcaption>
          </figure>
        </div>
      </section>
      </>}
    </ProductPageLayout>
  );
}


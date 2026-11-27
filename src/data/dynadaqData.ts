export type PageId =
  | 'home'
  | 'products'
  | 'product-vr'
  | 'product-bps'
  | 'product-vdl'
  | 'software'
  | 'applications'
  | 'shop'
  | 'downloads'
  | 'about'
  | 'quality-policy'
  | 'certificates'
  | 'news'
  | 'contact';

export type ProductFamily = 'all' | 'vr' | 'bps' | 'vps' | 'vdl';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  title: string;
  targetPage: PageId;
}

export interface ProductFamilyCard {
  id: 'vr' | 'bps' | 'vdl';
  title: string;
  description: string;
  image: string;
  targetPage: PageId;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  code: string;
  family: Exclude<ProductFamily, 'all'>;
  familyLabel: string;
  name: string;
  tagline: string;
  priceEur: number;
  image: string;
  highlights: string[];
  specs: ProductSpec[];
  recordingNote?: string;
}

export interface ApplicationArea {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];
  image: string;
  relatedProductIds: string[];
}

export interface NewsArticle {
  id: string;
  date: string;
  author: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
}

const mediaUrl = (filename: string) => `${import.meta.env.BASE_URL}dynadaq/${filename}`;

export const DYNADAQ_IMAGES = {
  heroStandalone: mediaUrl('hero-standalone.png'),
  heroVrFamily: mediaUrl('hero-vr-family.png'),
  softwareDesk: mediaUrl('software-desk.png'),
  prodVr: mediaUrl('prod-vr.jpg'),
  prodBps: mediaUrl('prod-bps.jpg'),
  prodVdl: mediaUrl('prod-vdl.jpg'),
  shopVr: mediaUrl('shop-vr.jpg'),
  shopBps: mediaUrl('shop-bps.jpg'),
  shopVps: mediaUrl('shop-vps.png'),
  shopVdl: mediaUrl('shop-vdl.jpg'),
  appVibration: mediaUrl('app-vibration.jpg'),
  appShock: mediaUrl('app-shock.png'),
  appTransport: mediaUrl('app-transport.png'),
  appEnvironmental: mediaUrl('app-environmental.jpg'),
  appMachineHealth: mediaUrl('app-machine-health.png'),
  appMl: mediaUrl('app-ml.jpg'),
  videoThumb: mediaUrl('video-thumb.jpg'),
  showcaseVideo: mediaUrl('showcase-video.mp4'),
  showcaseBanner: mediaUrl('showcase-banner.png'),
  signatureVr: mediaUrl('signature-vr.jpg'),
  quoteBg: mediaUrl('quote-bg.jpg'),
  news1: mediaUrl('news-1.jpg'),
  news2: mediaUrl('news-2.png'),
  paymentCards: mediaUrl('payment-cards.webp'),
  isoCertificate: mediaUrl('iso-9001-certificate.png'),
  vrStudioUnit: mediaUrl('vr-studio-unit.png'),
  vrTechDrawing: mediaUrl('vr-tech-drawing.png'),
  bpsStudioUnit: mediaUrl('bps-studio-unit.png'),
  vdlStudioUnit: mediaUrl('vdl-studio-unit.jpg'),
  oneAnalyzeFft1: mediaUrl('one-analyze-fft-1.png'),
  oneSetupDevice: mediaUrl('one-setup-device.png'),
  oneSetupTrigger: mediaUrl('one-setup-trigger.png'),
  oneMeasureFft2: mediaUrl('one-measure-fft-2.png'),
  oneMeasureCombined: mediaUrl('one-measure-combined.png'),
  oneAnalyzeOverview: mediaUrl('one-analyze-overview.png'),
  oneAnalyzeFiltered: mediaUrl('one-analyze-filtered.png'),
  oneAnalyzeFilterDialog: mediaUrl('one-analyze-filter-dialog.png'),
  oneAnalyzeExport: mediaUrl('one-analyze-export.png'),
  oneAccMeasure: mediaUrl('one-acc-measure.png'),
  oneBpsMeasure: mediaUrl('one-bps-measure.png'),
  oneAllMeasure: mediaUrl('one-all-measure.png'),
  oneAndroidAnalyze: mediaUrl('one-android-analyze.png'),
  oneAndroidMap: mediaUrl('one-android-map.png'),
  oneAppIcon: mediaUrl('one-app-icon.png'),
  oneAnalyzeFilteredLight: mediaUrl('one-analyze-filtered-light.png'),
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'standalone',
    image: DYNADAQ_IMAGES.heroStandalone,
    alt: 'Measure Every Moment of Motion — Standalone data logging solutions for vibration, shock and motion measurement',
    title: 'Measure Every Moment of Motion',
    targetPage: 'products',
  },
  {
    id: 'vr-family',
    image: DYNADAQ_IMAGES.heroVrFamily,
    alt: 'DynaDAQ VR Vibration Recorder Family',
    title: 'Vibration Recorder Family',
    targetPage: 'shop',
  },
];

export const PRODUCT_FAMILIES: ProductFamilyCard[] = [
  {
    id: 'vr',
    title: 'VR - Vibration Recorder',
    description:
      'VR is a triaxial vibration recorder with integrated environmental sensors.',
    image: DYNADAQ_IMAGES.prodVr,
    targetPage: 'product-vr',
  },
  {
    id: 'bps',
    title: 'BPS - Basic Performance System',
    description:
      'BPS module is the most compact and core family member, equipped with a GPS/GLONASS receiver for highly accurate positioning.',
    image: DYNADAQ_IMAGES.prodBps,
    targetPage: 'product-bps',
  },
  {
    id: 'vdl',
    title: 'VDL - Vehicle Data Logger',
    description:
      'VDL is a compact data logging device designed to collect and record GPS, CAN/CAN FD, and 3-axis acceleration data.',
    image: DYNADAQ_IMAGES.prodVdl,
    targetPage: 'product-vdl',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'vr1da',
    code: 'VR1DA',
    family: 'vr',
    familyLabel: 'VR - Vibration Recorder',
    name: 'VR1DA',
    tagline:
      'Digital Capacitive (DC) 20-bit triaxial vibration recorder with IMU, 16 GB internal memory, and 800 mAh battery.',
    priceEur: 1750,
    image: DYNADAQ_IMAGES.shopVr,
    highlights: [
      'Sample Rate: up to 4,000 Hz (DC) · 100 Hz (IMU)',
      'Measurement Range: ±10–40 g (DC) · ±16 g (IMU)',
      '16 GB storage · 800 mAh battery · 48 × 48 × 22 mm',
    ],
    specs: [
      { label: 'Sensor Type', value: 'Digital Capacitive (DC) 20-bit + IMU' },
      { label: 'Sample Rate', value: 'Up to 4,000 Hz (DC) · 100 Hz (IMU)' },
      { label: 'Measurement Range', value: '±10–40 g (DC) · ±16 g (IMU)' },
      { label: 'Frequency Range (3 dB)', value: 'Up to 950 Hz (DC)' },
      { label: 'Housing Material', value: 'Aluminum / Stainless Steel · IP20' },
      { label: 'Dimensions', value: '48 × 48 × 22 mm' },
      { label: 'Battery & Storage', value: '800 mAh · 16 GB' },
    ],
    recordingNote:
      'Continuous Recording Mode: up to 100 days at 15 Hz. Intelligent trigger recording pauses during inactivity and resumes when motion is detected.',
  },
  {
    id: 'vr1dd',
    code: 'VR1DD',
    family: 'vr',
    familyLabel: 'VR - Vibration Recorder',
    name: 'VR1DD',
    tagline:
      'Digital Capacitive ±40 g triaxial vibration and shock logger, 4.0 kHz max sample rate, 16 GB storage, 800 mAh battery.',
    priceEur: 1750,
    image: DYNADAQ_IMAGES.shopVr,
    highlights: [
      'Sensor Type: Digital Capacitive ±40 g',
      'Max Sample Rate: 4.0 kHz · 16 GB internal memory',
      '800 mAh rechargeable battery (up to 22h standard continuous)',
    ],
    specs: [
      { label: 'Sensor Type', value: 'Digital Capacitive' },
      { label: 'Range', value: '±40 g' },
      { label: 'Max. Sample Rate', value: '4.0 kHz' },
      { label: 'Storage', value: '16 GB' },
      { label: 'Battery Capacity', value: '800 mAh' },
      { label: 'Export Formats', value: '.CSV (Excel), .TXT, .MAT (MATLAB)' },
    ],
  },
  {
    id: 'vr2da',
    code: 'VR2DA',
    family: 'vr',
    familyLabel: 'VR - Vibration Recorder',
    name: 'VR2DA',
    tagline:
      'Extended 1,600 mAh battery and 32 GB internal storage triaxial DC vibration and shock data logger.',
    priceEur: 2250,
    image: DYNADAQ_IMAGES.shopVr,
    highlights: [
      'Sample Rate: up to 4,000 Hz (DC)',
      'Frequency Range (3 dB): up to 950 Hz',
      '32 GB storage · 1,600 mAh battery · IP20',
    ],
    specs: [
      { label: 'Sensor Type', value: 'Digital Capacitive (DC) 20-bit + IMU' },
      { label: 'Sample Rate', value: 'Up to 4,000 Hz (DC) · 100 Hz (IMU)' },
      { label: 'Measurement Range', value: '±10–40 g (DC) · ±16 g (IMU)' },
      { label: 'Frequency Range (3 dB)', value: 'Up to 950 Hz (DC)' },
      { label: 'Dimensions & Protection', value: '48 × 48 × 22 mm · IP20' },
      { label: 'Battery & Storage', value: '1,600 mAh · 32 GB' },
    ],
  },
  {
    id: 'vr2dd',
    code: 'VR2DD',
    family: 'vr',
    familyLabel: 'VR - Vibration Recorder',
    name: 'VR2DD',
    tagline:
      'Extended endurance Digital Capacitive ±40 g recorder with 32 GB memory and 1,600 mAh battery.',
    priceEur: 2250,
    image: DYNADAQ_IMAGES.shopVr,
    highlights: [
      'Digital Capacitive ±40 g · 4.0 kHz max sample rate',
      '32 GB internal memory · 1,600 mAh battery',
      'Trigger mode + single-button operation',
    ],
    specs: [
      { label: 'Sensor Type', value: 'Digital Capacitive' },
      { label: 'Range', value: '±40 g' },
      { label: 'Max. Sample Rate', value: '4.0 kHz' },
      { label: 'Storage', value: '32 GB' },
      { label: 'Battery Capacity', value: '1,600 mAh' },
    ],
  },
  {
    id: 'vr3am',
    code: 'VR3AM',
    family: 'vr',
    familyLabel: 'VR - Vibration Recorder',
    name: 'VR3AM',
    tagline:
      'Dual Digital Capacitive + Piezoelectric (±50 g) high-frequency recorder, 20 kHz sampling, 32 GB, 800 mAh.',
    priceEur: 2250,
    image: DYNADAQ_IMAGES.shopVr,
    highlights: [
      'Sensor Type: Digital Capacitive + Piezoelectric',
      'Range: ±50 g · Max Sample Rate: 20 kHz',
      '32 GB storage · 800 mAh battery (VR3AN ±100 g available)',
    ],
    specs: [
      { label: 'Sensor Type', value: 'Digital Capacitive + Piezoelectric' },
      { label: 'Range', value: '±50 g (VR3AN/VR3AV: ±100 g)' },
      { label: 'Max. Sample Rate', value: '20 kHz' },
      { label: 'Storage', value: '32 GB' },
      { label: 'Battery Capacity', value: '800 mAh' },
    ],
  },
  {
    id: 'vr4am',
    code: 'VR4AM',
    family: 'vr',
    familyLabel: 'VR - Vibration Recorder',
    name: 'VR4AM',
    tagline:
      'Digital Capacitive + Piezoelectric IEPE high-frequency recorder up to 20 kHz, 32 GB storage, 1,600 mAh battery.',
    priceEur: 2750,
    image: DYNADAQ_IMAGES.shopVr,
    highlights: [
      'Sensor Type: Digital Capacitive + Piezoelectric',
      'Max Sample Rate: 20 kHz · Up to ±2,000 g IEPE series',
      '32 GB storage · 1,600 mAh battery (VR4AN/AU/AV variants)',
    ],
    specs: [
      { label: 'Sensor Type', value: 'Digital Capacitive + Piezoelectric (IEPE)' },
      { label: 'Range', value: '±50 g to ±2,000 g (variant dependent)' },
      { label: 'Max. Sample Rate', value: '20 kHz' },
      { label: 'Frequency Range (3 dB)', value: 'Up to 5,000 Hz (Piezo)' },
      { label: 'Storage & Battery', value: '32 GB · 1,600 mAh' },
    ],
  },
  {
    id: 'bps-50',
    code: 'BPS-50',
    family: 'bps',
    familyLabel: 'BPS - Basic Performance System',
    name: 'BPS-50',
    tagline:
      'The BPS module is the most compact and core family member, equipped with a GPS/GLONASS receiver acquiring data at 50 Hz.',
    priceEur: 1150,
    image: DYNADAQ_IMAGES.shopBps,
    highlights: [
      'Update Rate: 50 Hz · Accuracy: 0.08 m/s RMS',
      'Horizontal Accuracy: 1.7 m · Heading: 0.3°',
      'GPS/GNSS antenna and USB cable included',
    ],
    specs: [
      { label: 'Update Rate', value: '50 Hz' },
      { label: 'Accuracy (RMS)', value: '0.08 m/s' },
      { label: 'Horizontal Accuracy', value: '1.7 m' },
      { label: 'Cold Start', value: '25 sec.' },
      { label: 'Operating Temperature', value: '-40 °C to +85 °C' },
      { label: 'Maximum Velocity', value: '500 m/s' },
      { label: 'Dimensions & Weight', value: '92.71 × 64.2 × 21.66 mm · 132 g · USB Powered' },
    ],
  },
  {
    id: 'bps-25',
    code: 'BPS-25',
    family: 'bps',
    familyLabel: 'BPS - Basic Performance System',
    name: 'BPS-25',
    tagline:
      'Compact 25 Hz GNSS module with 0.05 m/s RMS accuracy for position, speed, and distance via USB.',
    priceEur: 950,
    image: DYNADAQ_IMAGES.shopBps,
    highlights: [
      'Update Rate: 25 Hz · Accuracy: 0.05 m/s RMS',
      'Horizontal Accuracy: 2.0 m · Cold Start: 26 sec.',
      'GPS, GLONASS, Galileo · USB Powered',
    ],
    specs: [
      { label: 'Update Rate', value: '25 Hz' },
      { label: 'Accuracy (RMS)', value: '0.05 m/s' },
      { label: 'Horizontal Accuracy', value: '2.0 m' },
      { label: 'Cold Start', value: '26 sec.' },
      { label: 'Supported Systems', value: 'GPS, GLONASS, Galileo' },
      { label: 'Operating Temperature', value: '-40 °C to +85 °C' },
    ],
  },
  {
    id: 'bps-10',
    code: 'BPS-10',
    family: 'bps',
    familyLabel: 'BPS - Basic Performance System',
    name: 'BPS-10',
    tagline:
      '10 Hz GPS/GLONASS receiver for distance, speed, and positioning data over USB.',
    priceEur: 715,
    image: DYNADAQ_IMAGES.shopBps,
    highlights: [
      'Update Rate: 10 Hz · GPS, GLONASS, Galileo',
      'Operating Temperature: -40 °C to +85 °C',
      'GPS/GNSS antenna and USB cable included',
    ],
    specs: [
      { label: 'Update Rate', value: '10 Hz' },
      { label: 'Heading Accuracy', value: '0.3 Degrees' },
      { label: 'Supported Systems', value: 'GPS, GLONASS, Galileo' },
      { label: 'Interface & Power', value: 'USB · USB Powered' },
      { label: 'Dimensions & Weight', value: '92.71 × 64.2 × 21.66 mm · 132 g' },
    ],
  },
  {
    id: 'vps-50',
    code: 'VPS-50',
    family: 'vps',
    familyLabel: 'VPS - Vehicle Performance System',
    name: 'VPS-50',
    tagline:
      'GNSS-based measurement device that accurately records the speed, position, and acceleration of vehicles or moving systems at 50 Hz.',
    priceEur: 1540,
    image: DYNADAQ_IMAGES.shopVps,
    highlights: [
      'Data Update Rate: 50 Hz + Built-in Accelerometer',
      'CAN Output, PPS Output & Analog Voltage Output',
      'USB Powered or 12 V Vehicle Power Supply (banana connectors)',
    ],
    specs: [
      { label: 'Data Update Rate', value: '50 Hz' },
      { label: 'Built-in Accelerometer', value: 'Real-time triaxial acceleration' },
      { label: 'Outputs', value: 'CAN · PPS (Pulse Per Second) · Analog Speed Voltage' },
      { label: 'Power Supply', value: 'USB or 12 V Vehicle Power' },
    ],
  },
  {
    id: 'vps-25',
    code: 'VPS-25',
    family: 'vps',
    familyLabel: 'VPS - Vehicle Performance System',
    name: 'VPS-25',
    tagline:
      '25 Hz GNSS-based measurement device with built-in accelerometer, CAN, PPS, and analog speed output.',
    priceEur: 1210,
    image: DYNADAQ_IMAGES.shopVps,
    highlights: [
      'Data Update Rate: 25 Hz + Built-in Accelerometer',
      'CAN, PPS & Analog Speed Output',
      'USB or 12 V Vehicle Power Supply',
    ],
    specs: [
      { label: 'Data Update Rate', value: '25 Hz' },
      { label: 'Outputs', value: 'CAN · PPS · Analog Output' },
      { label: 'Power Supply', value: 'USB or 12 V Vehicle Power' },
    ],
  },
  {
    id: 'vps-10',
    code: 'VPS-10',
    family: 'vps',
    familyLabel: 'VPS - Vehicle Performance System',
    name: 'VPS-10',
    tagline:
      '10 Hz GNSS-based measurement device with built-in accelerometer, CAN, PPS, and analog speed output.',
    priceEur: 935,
    image: DYNADAQ_IMAGES.shopVps,
    highlights: [
      'Data Update Rate: 10 Hz + Built-in Accelerometer',
      'CAN, PPS & Analog Speed Output',
      'USB or 12 V Vehicle Power Supply',
    ],
    specs: [
      { label: 'Data Update Rate', value: '10 Hz' },
      { label: 'Outputs', value: 'CAN · PPS · Analog Output' },
      { label: 'Power Supply', value: 'USB or 12 V Vehicle Power' },
    ],
  },
  {
    id: 'vdl',
    code: 'VDL',
    family: 'vdl',
    familyLabel: 'VDL - Vehicle Data Logger',
    name: 'VDL',
    tagline:
      'VDL combines CAN bus data, GPS tracking, and precision accelerometer recording in one powerful device.',
    priceEur: 1750,
    image: DYNADAQ_IMAGES.shopVdl,
    highlights: [
      '25 Hz GPS output (NMEA) + ±8 g 3-axis accelerometer',
      '2 independent CAN 2.0 / CAN FD channels (up to 2 Mbit/s)',
      'Configurable CAN ID filtering · Removable SD card storage',
    ],
    specs: [
      { label: 'GPS Update Rate & Protocol', value: '25 Hz · NMEA' },
      { label: 'CAN Channels', value: '2 (CAN1, CAN2) · CAN 2.0 / CAN FD' },
      { label: 'Maximum Bit Rates', value: 'CAN: 1 Mbit/s · CAN FD: 2 Mbit/s' },
      { label: 'CAN Filtering', value: 'Configurable CAN ID & ID Range Filtering' },
      { label: 'Accelerometer', value: '3-Axis MEMS · ±8 g · 12-bit · 3.9 mg/LSB' },
      { label: 'Storage', value: 'SD Card (Offline Analysis via SD Card)' },
    ],
    recordingNote:
      'Designed for automotive testing and validation, vehicle dynamics analysis, vehicle performance analysis, and automotive R&D.',
  },
];

export const APPLICATION_AREAS: ApplicationArea[] = [
  {
    id: 'vibration-sensing',
    title: 'Vibration Sensing & Recording',
    shortDescription:
      'High-res triaxial vibration measurements for structural testing, machinery diagnostics, and vibration studies. 0–950 Hz response, 20-bit resolution for low-frequency motion. Accurate long-term profiling.',
    fullDescription: [
      'DynaDAQ provides high-resolution triaxial vibration measurements suitable for structural testing, rotating machinery diagnostics, and general vibration studies.',
      'Its wide 0–950 Hz response and 20-bit resolution enable precise capture of subtle low-frequency motion as well as more dynamic behaviors. Ideal for applications requiring accurate, long-term vibration profiling.',
    ],
    image: DYNADAQ_IMAGES.appVibration,
    relatedProductIds: ['vr1da', 'vr1dd', 'vr2da'],
  },
  {
    id: 'shock-impact',
    title: 'Shock & Impact Testing',
    shortDescription:
      'DynaDAQ is ideal for high-impact events with ranges up to ±40 g and sampling rates of 4000 Hz. Internal sensors provide precise data for product validation, material testing, and impact environments.',
    fullDescription: [
      'DynaDAQ is highly suitable for high-impact, transient, and drop shock events with selectable ranges up to ±2,000 g and sampling rates reaching 20,000 Hz.',
      'The fast response and robust internal sensors ensure accurate characterization of transient events. Perfect for product validation, material testing, and impact sensitive environments.',
    ],
    image: DYNADAQ_IMAGES.appShock,
    relatedProductIds: ['vr1da', 'vr1dd', 'vr2da', 'vr4am'],
  },
  {
    id: 'shipping-transport',
    title: 'Shipping & Transport Monitoring',
    shortDescription:
      'DynaDAQ monitors vibration and shock exposure in shipping operations, ensuring product integrity and compliance with standards.',
    fullDescription: [
      'DynaDAQ provides continuous monitoring of vibration and shock exposure throughout shipping and logistics operations. Extended operating life, and large onboard storage make it ideal for long-duration transport missions, capturing critical handling conditions from departure to delivery.',
      'This capability helps ensure product integrity, supports compliance with shipping standards, and offers a reliable way to identify potential damage risks across the entire transport chain.',
    ],
    image: DYNADAQ_IMAGES.appTransport,
    relatedProductIds: ['vr1dd', 'bps-50'],
  },
  {
    id: 'environmental-testing',
    title: 'Enviromental Testing & Field Measurements',
    shortDescription:
      'DynaDAQ is designed for reliable performance in harsh environments with integrated sensing capabilities for field data collection.',
    fullDescription: [
      'DynaDAQ is engineered for reliable performance in harsh and variable environments. Its integrated vibration and environmental sensing capabilities deliver comprehensive field data required for environmental testing, industrial evaluations, and on-site diagnostics.',
      'The rugged aluminum/stainless-steel enclosure provides enhanced protection in challenging conditions, while its wide operating temperature range ensures consistent, dependable operation during demanding field work and environmental qualification processes.',
    ],
    image: DYNADAQ_IMAGES.appEnvironmental,
    relatedProductIds: ['vr1da', 'vr2da', 'vps-50', 'bps-50'],
  },
  {
    id: 'machine-health',
    title: 'Machine Health Monitoring',
    shortDescription:
      'DynaDAQ provides precision and stability for machine condition monitoring, supporting preventive maintenance programs and asset lifespan extension.',
    fullDescription: [
      'DynaDAQ delivers the precision and stability needed for machine condition monitoring. By capturing long-term vibration trends, imbalance indicators, and early-stage anomalies, it supports preventive maintenance programs and helps extend asset lifespan.',
      'An effective solution for monitoring rotating machines, civil structures, and mechanical systems.',
    ],
    image: DYNADAQ_IMAGES.appMachineHealth,
    relatedProductIds: ['vr1da', 'vr1dd', 'vr2da', 'vps-50'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning & Data Analysis',
    shortDescription:
      'DynaDAQ captures high-resolution data for analysis, feature extraction, trend evaluation, and event characterization. It is valuable for engineers and researchers developing monitoring and diagnostic systems.',
    fullDescription: [
      'DynaDAQ captures high-resolution vibration and environmental data that can be directly utilized in data analysis and machine learning workflows. Its clean and consistent signal output supports accurate feature extraction, trend evaluation, and event characterization—key steps in building predictive models and diagnostic algorithms.',
      'This makes DynaDAQ a valuable data source for engineers and researchers developing intelligent monitoring, anomaly detection, and performance assessment systems.',
    ],
    image: DYNADAQ_IMAGES.appMl,
    relatedProductIds: ['vr1da', 'vr1dd', 'vr2da', 'vps-50'],
  },
];

export const TRUSTED_LOGOS = [
  { name: 'TürkTraktör', src: mediaUrl('partner-turktraktor.png') },
  { name: 'Roketsan', src: mediaUrl('partner-roketsan.png') },
  { name: 'Otokar', src: mediaUrl('partner-otokar.webp') },
  { name: 'BMC', src: mediaUrl('partner-bmc.jpg') },
  { name: 'ASELSAN', src: mediaUrl('partner-aselsan.png') },
  { name: 'TEI', src: mediaUrl('partner-tei.png') },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'online-monitoring-one',
    date: 'November 26, 2026',
    author: 'Canan Karadeniz',
    title: 'DynaDAQ VR: Now with Online Vibration Monitoring and Free DynaDAQ ONE Software',
    excerpt:
      'Enhanced Flexibility for Standalone Data Logging and Real-Time Vibration Monitoring. Vibration and shock measurements are essential in many engineering applications, from machinery condition assessment to automotive testing, product validation, and...',
    body: [
      'Vibration and shock measurements are essential in many engineering applications, from machinery condition assessment to automotive testing, product validation, and structural monitoring. Developed by Dynalabs, the DynaDAQ VR is a portable triaxial vibration and shock data logger designed to record acceleration data directly onto its internal storage.',
      'Now, with the introduction of DynaDAQ ONE, DynaDAQ VR offers even greater flexibility by supporting online vibration monitoring through a USB Type-C connection. Users can now choose between two operating modes: record vibration data directly onto the device for standalone measurements or connect it to a computer to monitor vibration signals in real time using the free DynaDAQ ONE software.',
      'Key software features include live triaxial data visualization with individual or combined axis views, live FFT analysis to identify dominant vibration frequencies, C1–C2 range statistics, zero-phase Butterworth filters, and direct export to CSV or MATLAB (.mat).',
    ],
    image: DYNADAQ_IMAGES.news1,
  },
  {
    id: 'portable-triaxial-vr',
    date: 'October 28, 2025',
    author: 'atilla muslu',
    title: 'DynaDAQ VR: Portable Triaxial Vibration and Shock Data Logger',
    excerpt:
      'Accurate recording of vibration and shock data is essential in industrial applications for evaluating machinery performance, conducting product validation tests, and analyzing dynamic systems. Developed by Dynalabs, the DynaDAQ VR...',
    body: [
      'Accurate recording of vibration and shock data is essential in industrial applications for evaluating machinery performance, conducting product validation tests, and analyzing dynamic systems. Developed by Dynalabs, the DynaDAQ VR (Vibration Recorder) is a compact, portable vibration and shock data logger designed for both field and laboratory measurements.',
      'The DynaDAQ VR offers measurement options tailored to different acceleration ranges and frequency requirements: Digital Capacitive Accelerometer (±40 g, up to 4,000 Hz), Piezoelectric IEPE Accelerometer (up to ±2,000 g, up to 20,000 Hz), and an Inertial Measurement Unit (IMU) up to 100 Hz.',
      'With its compact 48 × 48 × 22 mm aluminum/stainless steel housing, integrated environmental sensors, and continuous or trigger recording modes, DynaDAQ VR enables engineers to efficiently acquire, record, and analyze vibration data.',
    ],
    image: DYNADAQ_IMAGES.news2,
  },
];

export const DYNADAQ_ONE_DOWNLOADS = {
  windowsExe:
    'https://github.com/muhammedtiryaki/dynadaq-one/releases/latest/download/DynaDAQ-One-Setup.exe',
  androidApk:
    'https://github.com/muhammedtiryaki/dynadaq-one/releases/latest/download/DynaDAQ-One.apk',
};

export const DOWNLOAD_ITEMS = [
  {
    id: 'dynadaq-one-win',
    category: 'Software',
    title: 'Download DynaDAQ ONE Software',
    description:
      'Setup, live measurement, FFT analysis, C1–C2 range statistics, and CSV / MATLAB .mat export for Windows PCs and Android.',
    href: DYNADAQ_ONE_DOWNLOADS.windowsExe,
    androidHref: DYNADAQ_ONE_DOWNLOADS.androidApk,
    actionLabel: 'Download',
  },
  {
    id: 'vr-datasheet',
    category: 'Manuals & Datasheet',
    title: 'VR Manuals & Datasheet',
    description: 'Full technical specifications, recording durations, and mechanical drawings for DynaDAQ VR.',
    href: 'https://cdn.shopify.com/s/files/1/0616/7255/4551/files/VR_Datasheet.pdf?v=1786608923',
    actionLabel: 'Open PDF',
  },
  {
    id: 'bps-datasheet',
    category: 'Manuals & Datasheet',
    title: 'BPS Manuals & Datasheet',
    description: 'Complete datasheet and installation guide for BPS-10, BPS-25, and BPS-50 GNSS modules.',
    href: 'https://cdn.shopify.com/s/files/1/0616/7255/4551/files/BPS_Datasheet_271126_1.pdf?v=1795764722',
    actionLabel: 'Open PDF',
  },
];

export const QUALITY_POLICY_POINTS = [
  'Committed to providing accurate and effective service by delivering quality products in line with the requirements of the TS EN ISO 9001 standard.',
  'To be a reliable and sought-after company by fully meeting customer needs and expectations in all processes.',
  'To closely follow and apply technological developments to reduce costs and increase profitability.',
  'To maintain high employee satisfaction, loyalty, and motivation through continuous training programs that support the development of our staff within the framework of quality systems.',
  'To establish awareness of quality, environment, and occupational safety among all employees.',
  'To foster a trust-based collaboration with suppliers.',
  'To expand our technical expertise internationally to promote both our company and our country on the global stage.',
  'To prevent potential future nonconformities by offering the most appropriate, accurate, and economical solutions as quickly as possible.',
  'To be a respected and exemplary organization that is mindful of the society and environment we are a part of.',
  'To continuously grow our business volume and contribute to the national economy.',
];

export const CONTACT_INFO = {
  company: 'DYNALABS MUHENDISLIK INDUSTRY AND TRADE LTD.',
  address: 'Ostim OSB Mah. 100 Yıl Bulvarı Ostim Prestij İş Merkezi No:55B/11 Yenimahalle 06374 Ankara TURKEY',
  emails: {
    general: 'dynalabs@dynalabs.com.tr',
    sales: 'sales@dynalabs.com.tr',
    support: 'support@dynalabs.com.tr',
  },
  phone: '+90 312 386 21 89',
  social: {
    youtube: 'https://www.youtube.com/@dynalabs7737/featured',
    linkedin: 'https://linkedin.com/company/dynalabs-engineering/',
  },
  isoPdf: 'https://cdn.shopify.com/s/files/1/0616/7255/4551/files/DynaLabs-IS0-9001-Certificate-1.pdf?v=1767099647',
  footerSummary:
    'High-performance data acquisition solutions for vibration, shock, and environmental testing. Engineered for reliable measurements in demanding field and laboratory environments.',
};

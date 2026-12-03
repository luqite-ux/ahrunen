export interface CategoryItem {
  id: 'mvr' | 'multi' | 'tvr' | 'extraction'
  label: string
  shortNote: string
  capacitySpan: string
  href: string
}

export interface ProductItem {
  slug: string
  name: string
  category: 'mvr' | 'multi' | 'tvr' | 'extraction'
  categoryLabel: string
  capacity: string
  maxKgh: number | null
  weightSpec: string
  alloys: string[]
  moq: string
  leadTime: string
  fit: string
  summary: string
  processFlow: string[]
  specs: { label: string; value: string }[]
  img: string
  gallery: { src: string; alt: string }[]
}

export interface CertItem {
  id: string
  title: string
  ref: string
  kind: string
  img: string
  scope?: string
}

export interface CaseStudyItem {
  id: string
  client: string
  sector: string
  system: string
  img: string
  alt: string
  summary: string
}

export interface SectorItem {
  id: string
  title: string
  feedChallenge: string
  recommendedSeries: string
  alloys: string
  referenceClients: string
}

export interface FaqGroup {
  id: string
  label: string
  items: { id: string; q: string; a: string }[]
}

export const BRAND = {
  legalEn: 'Anhui Runen Environmental Technology Co., Ltd.',
  shortEn: 'Runen Environment',
  abbr: 'ANRE',
  established: '2018',
  uscc: '91340100MA2RWGTP2B',
  address:
    "No. 13 Building, Liando U Valley Lu'an Smart Manufacturing Industrial Park, Lu'an Economic & Technological Development Zone, Anhui, China",
  mobilePhone: '+86-13605605677',
  landlinePhone: '+86-564-3269505',
  legacySite: 'www.ahrunen.com',
  emailPendingNote: 'Formal corporate email address to be published',
}

export const PRODUCT_CATEGORIES: CategoryItem[] = [
  {
    id: 'mvr',
    label: 'MVR Evaporators',
    shortNote: 'Mechanical vapor recompression skids recycling secondary steam latent heat.',
    capacitySpan: '500 - 3,500+ kg/h',
    href: '/products?category=mvr',
  },
  {
    id: 'multi',
    label: 'Multi-Effect Evaporators',
    shortNote: 'Double, triple & 4-effect forced-circulation trains for high-salt crystallization.',
    capacitySpan: '3,000 - 30,000 kg/h',
    href: '/products?category=multi',
  },
  {
    id: 'tvr',
    label: 'TVR Evaporators',
    shortNote: 'Thermal steam-ejector vapor recompression falling-film concentration towers.',
    capacitySpan: '1,000 - 15,000 kg/h',
    href: '/products?category=tvr',
  },
  {
    id: 'extraction',
    label: 'Extraction & Concentration Systems',
    shortNote: 'Vacuum low-temperature concentration and organic solvent recovery units.',
    capacitySpan: '50 - 500 kg/h',
    href: '/products?category=extraction',
  },
]

export const ALLOYS = ['TA2 Titanium', 'Duplex 2205', '316L', '304']

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'mvr-evaporator-system',
    name: 'MVR Evaporator System',
    category: 'mvr',
    categoryLabel: 'MVR Evaporators',
    capacity: '1,500 kg/h',
    maxKgh: 1500,
    weightSpec: '20 t (engineered assembly)',
    alloys: ['TA2 Titanium', 'Duplex 2205', '316L', '304'],
    moq: '1 Set',
    leadTime: '60-80 days',
    fit: 'Salt-sulfate separation: evaporation, crystallization, centrifugation & drying',
    summary:
      'Modular mechanical vapor recompression platform engineered to separate mixed chloride and sulfate brines through continuous evaporation, forced-circulation crystallization, salt dewatering centrifugation, and closed drying.',
    processFlow: [
      'Raw brine preheating via plate heat exchanger against warm distilled condensate',
      'Secondary vapor recompression via electrical Roots or centrifugal steam compressor',
      'Forced-circulation salt supersaturation inside external tube-shell calandria & separator',
      'Automated centrifuge crystal discharge and condensate reuse',
    ],
    specs: [
      { label: 'Nominal Evaporation Rate', value: '1,500 kg/h (scalable 500 - 10,000 kg/h)' },
      { label: 'Reference Skid Mass', value: '20 t' },
      { label: 'Wetted Metallurgy', value: 'Titanium TA2 / Duplex 2205 / SUS 316L / SUS 304' },
      { label: 'Heat Transfer Core', value: 'Falling-film or forced-circulation calandria + cyclone separator' },
      { label: 'Minimum Order', value: '1 Set' },
      { label: 'Factory Lead Time', value: '60-80 days (skid FAT prior to dispatch)' },
    ],
    img: '/images/products/mvr-evaporator.jpg',
    gallery: [
      { src: '/images/products/mvr-evaporator.jpg', alt: 'MVR Evaporator System isometric render' },
      { src: '/images/cases/mvr-compressor-skid.jpg', alt: 'MVR mechanical vapor compressor skid assembly' },
      { src: '/images/cases/mvr-falling-film-tower.jpg', alt: 'MVR falling-film vertical tower' },
    ],
  },
  {
    slug: 'double-effect-evaporator',
    name: 'Double-Effect Evaporator',
    category: 'multi',
    categoryLabel: 'Multi-Effect Evaporators',
    capacity: '5,000 kg/h',
    maxKgh: 5000,
    weightSpec: '30 t (engineered assembly)',
    alloys: ['TA2 Titanium', 'Duplex 2205', '316L', '304'],
    moq: '1 Set',
    leadTime: '60-80 days',
    fit: 'Ammonium sulfate & leachate concentration',
    summary:
      'Dual-stage thermal evaporator using live boiler steam in effect one and cascading secondary vapor directly into effect two, well suited for medium-volume ammonium sulfate, leachate, and intermediate chemical streams.',
    processFlow: [
      'Live steam feeds first-effect heating chamber under controlled vacuum',
      'First-effect vapor drives second-effect calandria to cut raw steam consumption',
      'Anti-fouling circulation velocity keeps crystal slurry suspended cleanly',
      'Condensate heat recovery lowers cooling tower duty',
    ],
    specs: [
      { label: 'Nominal Evaporation Rate', value: '5,000 kg/h' },
      { label: 'Reference System Mass', value: '30 t' },
      { label: 'Wetted Metallurgy', value: 'Titanium TA2 / Duplex 2205 / SUS 316L / SUS 304' },
      { label: 'Configuration', value: '2-Effect parallel/counter-current circulation' },
      { label: 'Minimum Order', value: '1 Set' },
      { label: 'Factory Lead Time', value: '60-80 days' },
    ],
    img: '/images/products/double-effect.jpg',
    gallery: [
      { src: '/images/products/double-effect.jpg', alt: 'Double-Effect Evaporator system render' },
      { src: '/images/cases/multi-effect-nh4-2so4-4effect.jpg', alt: 'Multi-effect ammonium sulfate crystallizer skid' },
    ],
  },
  {
    slug: 'triple-effect-evaporator',
    name: 'Triple-Effect Evaporator',
    category: 'multi',
    categoryLabel: 'Multi-Effect Evaporators',
    capacity: '10,000 kg/h',
    maxKgh: 10000,
    weightSpec: '100 t (plant module)',
    alloys: ['TA2 Titanium', 'Duplex 2205', '316L', '304'],
    moq: '1 Set',
    leadTime: '60-80 days',
    fit: 'Ammonium chloride / high-salt crystallization',
    summary:
      'High-capacity three-effect forced-circulation crystallization plant designed for sites with plant steam utility handling high-TDS ammonium chloride, sodium chloride, and sodium sulfate crystallization up to 10-30 t/h.',
    processFlow: [
      'Three stepped pressure-temperature evaporation effects reduce net steam ratio',
      'External forced-circulation loops control crystal nucleation and prevent tube scaling',
      'Elutriation leg classifies coarse salt crystals prior to centrifuge separation',
      'Mother liquor recycles continuously to maintain high ZLD recovery',
    ],
    specs: [
      { label: 'Nominal Evaporation Rate', value: '10,000 kg/h (plant line up to 30,000 kg/h)' },
      { label: 'Reference System Mass', value: '100 t' },
      { label: 'Wetted Metallurgy', value: 'Titanium TA2 / Duplex 2205 / SUS 316L' },
      { label: 'Target Salts', value: 'NH4Cl, NaCl, Na2SO4 & agrochemical brines' },
      { label: 'Minimum Order', value: '1 Set' },
      { label: 'Factory Lead Time', value: '60-80 days' },
    ],
    img: '/images/products/triple-effect.jpg',
    gallery: [
      { src: '/images/products/triple-effect.jpg', alt: 'Triple-Effect Evaporator clean render' },
      { src: '/images/cases/multi-effect-nh4cl-3effect.jpg', alt: 'Three-effect NH4Cl crystallization towers' },
      { src: '/images/cases/multi-effect-na2so4-3effect.jpg', alt: 'Sodium sulfate three-effect industrial installation' },
    ],
  },
  {
    slug: 'extraction-concentration-equipment',
    name: 'Extraction & Concentration Equipment',
    category: 'extraction',
    categoryLabel: 'Extraction & Concentration Systems',
    capacity: '50-500 kg/h',
    maxKgh: 500,
    weightSpec: '5 t (skid)',
    alloys: ['316L', '304', 'Duplex 2205'],
    moq: '1 Set',
    leadTime: '60-80 days (pilot lab units 60-90 days)',
    fit: 'Solvent recovery & botanical / heat-sensitive concentration',
    summary:
      'Compact vacuum extraction, distillation, and heat-sensitive concentration unit for pharmaceutical intermediates, botanical extracts, fine chemical solvents, and laboratory pilot verification.',
    processFlow: [
      'Jacketed extraction & solvent reflux condenser stage',
      'Low-temperature vacuum thin-film or single-effect evaporation',
      'Precision sight-glass & sanitary CIP pipework layout',
      'Concentrated extract collection for drying or purification',
    ],
    specs: [
      { label: 'Nominal Evaporation Rate', value: '50 - 500 kg/h' },
      { label: 'Reference Skid Mass', value: '5 t' },
      { label: 'Wetted Metallurgy', value: 'SUS 316L / SUS 304 / TA2' },
      { label: 'Ideal Application', value: 'Pharma extract concentration, ethanol/ethyl acetate recovery, pilot skids' },
      { label: 'Minimum Order', value: '1 Set' },
      { label: 'Lead Time', value: '60-80 days (custom pilot units 60-90 days)' },
    ],
    img: '/images/products/extraction-concentration.jpg',
    gallery: [
      { src: '/images/products/extraction-concentration.jpg', alt: 'Extraction & Concentration stainless skid' },
    ],
  },
  {
    slug: 'anre-mvr-1-5t',
    name: 'ANRE-MVR1.5T Compact MVR Skid',
    category: 'mvr',
    categoryLabel: 'MVR Evaporators',
    capacity: '1,500 kg/h',
    maxKgh: 1500,
    weightSpec: 'Skid-mounted modular footprint',
    alloys: ['TA2 Titanium', 'Duplex 2205', '316L'],
    moq: '1 Set',
    leadTime: '60-80 days',
    fit: 'Integrated factory-tested skid with pusher/basket salt centrifuge',
    summary:
      'Factory pre-piped MVR skid combining tubular preheating, vertical heater/separator vessels, electrical vapor compressor, and integrated dewatering centrifuge station for rapid site hookup.',
    processFlow: [
      'Factory skid wiring and instrument loop checked before dispatch',
      'Minimal live-steam demand required only at cold startup',
      'Automated PLC antifoam, level, and density stabilization',
      'Direct discharge of damp-dry industrial salt crystals',
    ],
    specs: [
      { label: 'Model Code', value: 'ANRE-MVR1.5T' },
      { label: 'Nominal Evaporation Rate', value: '1,500 kg/h' },
      { label: 'Skid Integration', value: 'Heater + Separator + Compressor + Salt Centrifuge' },
      { label: 'Wetted Metallurgy', value: 'TA2 Titanium / Duplex 2205 / 316L' },
      { label: 'Minimum Order', value: '1 Set' },
      { label: 'Factory Inspection', value: 'Witnessed hydrostatic & mechanical FAT' },
    ],
    img: '/images/products/anre-mvr-1-5t-centrifuge-station.jpg',
    gallery: [
      { src: '/images/products/anre-mvr-1-5t-centrifuge-station.jpg', alt: 'ANRE-MVR1.5T Compact MVR Skid and centrifuge' },
      { src: '/images/cases/mvr-compressor-skid.jpg', alt: 'Compact MVR compressor assembly' },
    ],
  },
  {
    slug: 'anre-mvr-3-5t',
    name: 'ANRE-MVR3.5T Twin-Tower MVR Evaporator',
    category: 'mvr',
    categoryLabel: 'MVR Evaporators',
    capacity: '3,500 kg/h',
    maxKgh: 3500,
    weightSpec: 'Twin-tower heavy skid',
    alloys: ['TA2 Titanium', 'Duplex 2205', '316L'],
    moq: '1 Set',
    leadTime: '60-80 days',
    fit: 'Hybrid falling film + forced circulation for variable-TDS industrial effluent',
    summary:
      'Dual-tower MVR configuration pairing a high-efficiency falling-film concentration stage with a forced-circulation salt crystallizer, delivering lower boiling-point elevation penalties on RO reject and lithium brines.',
    processFlow: [
      'Tower 1 falling-film pre-concentrates dilute feed cleanly without salt precipitation',
      'Tower 2 forced circulation drives high-density crystal slurry without heat-tube scaling',
      'Shared high-head vapor compression loop maximizes latent heat recovery',
      'Automated CIP wash valves extend continuous operating campaigns',
    ],
    specs: [
      { label: 'Model Code', value: 'ANRE-MVR3.5T' },
      { label: 'Nominal Evaporation Rate', value: '3,500 kg/h' },
      { label: 'Hybrid Flowsheet', value: 'Falling Film Pre-Concentration + Forced-Circulation Crystallizer' },
      { label: 'Wetted Metallurgy', value: 'TA2 Titanium / Duplex 2205 / 316L' },
      { label: 'Target Sectors', value: 'Lithium refining, semiconductor RO reject, electroplating brines' },
    ],
    img: '/images/products/anre-mvr-3-5t-twin-tower.jpg',
    gallery: [
      { src: '/images/products/anre-mvr-3-5t-twin-tower.jpg', alt: 'ANRE-MVR3.5T Twin-Tower MVR Evaporator installed' },
    ],
  },
  {
    slug: 'multi-effect-forced-circulation-crystallizer',
    name: 'Multi-Effect Forced-Circulation Crystallizer',
    category: 'multi',
    categoryLabel: 'Multi-Effect Evaporators',
    capacity: '1-4 effects',
    maxKgh: 12000,
    weightSpec: 'Custom per flowsheet',
    alloys: ['TA2 Titanium', 'Duplex 2205', '316L'],
    moq: '1 Set',
    leadTime: '60-80 days',
    fit: 'Scaling and solid-bearing brines (1-4 effect custom arrangements)',
    summary:
      'Anti-scaling forced-circulation evaporator-crystallizer configurable from single to four effects, suppressing tube boiling inside the heat exchanger via axial circulation pumps to handle calcium sulfate and hazardous wastes.',
    processFlow: [
      'High-flow axial circulation pump maintains hydrostatic suppression head across calandria',
      'Flash boiling occurs strictly inside oversized vapor-liquid separator cone',
      'Coarse salt suspension separates cleanly into external settling & centrifuge loop',
      'Available in single, double, triple, or quadruple effect steam staging',
    ],
    specs: [
      { label: 'Staging Options', value: '1 to 4 Effects (Continuous or Batch)' },
      { label: 'Capacity Range', value: '500 - 30,000 kg/h' },
      { label: 'Fouling Protection', value: 'Suppressed-boiling tube side with axial flow circulation pump' },
      { label: 'Wetted Metallurgy', value: 'TA2 Titanium / Duplex 2205 / 316L' },
    ],
    img: '/images/products/multi-effect-4effect.jpg',
    gallery: [
      { src: '/images/products/multi-effect-4effect.jpg', alt: 'Multi-Effect Forced-Circulation Crystallizer field plant' },
      { src: '/images/cases/case-foxconn-4effect-ro-wastewater.jpg', alt: 'Four-effect electronics RO wastewater system' },
    ],
  },
  {
    slug: 'tvr-falling-film-evaporator',
    name: 'TVR Falling-Film Evaporator',
    category: 'tvr',
    categoryLabel: 'TVR Evaporators',
    capacity: 'Dual & four-effect',
    maxKgh: 8000,
    weightSpec: 'Per project',
    alloys: ['TA2 Titanium', '316L', '304'],
    moq: '1 Set',
    leadTime: '60-80 days',
    fit: 'Steam-ejector vapor recompression for heat-sensitive liquid concentration',
    summary:
      'Thermal Vapor Recompression (TVR) falling-film evaporator incorporating precision Venturi steam thermocompressors to entrench part of first-effect secondary vapor, delivering short residence time and multi-effect steam savings.',
    processFlow: [
      'Top liquid distributor forms uniform thin falling film inside heated vertical tubes',
      'Short fluid hold-up protects food, API, and bio-extract components from thermal degradation',
      'TVR thermocompressor recycles secondary steam using available medium-pressure motive steam',
      'Configured cleanly in dual-effect, triple-effect, or four-effect skids',
    ],
    specs: [
      { label: 'Configuration', value: 'Dual-Effect & Four-Effect TVR Falling-Film' },
      { label: 'Energy Advantage', value: 'Thermocompressor cuts boiler live steam usage equivalent to adding 1 extra effect' },
      { label: 'Wetted Metallurgy', value: '316L Sanitary / 304 / TA2 Titanium' },
      { label: 'Minimum Order', value: '1 Set' },
    ],
    img: '/images/products/tvr-four-effect-falling-film.jpg',
    gallery: [
      { src: '/images/products/tvr-four-effect-falling-film.jpg', alt: 'Four-effect TVR falling-film evaporator unit' },
      { src: '/images/cases/tvr-double-effect-falling-film.jpg', alt: 'Dual-effect TVR falling-film evaporator' },
    ],
  },
]

export const SECTORS: SectorItem[] = [
  {
    id: 'semi',
    title: 'Semiconductor & Electronics RO',
    feedChallenge: 'Reverse osmosis reject brines with mixed salts requiring minimal footprint and stable automated unattended runs.',
    recommendedSeries: 'ANRE-MVR1.5T & Four-Effect Evaporators',
    alloys: '316L / Duplex 2205',
    referenceClients: 'Foxconn, Infineon, Suoersi Optoelectronics',
  },
  {
    id: 'battery',
    title: 'Battery & New Energy Metallurgy',
    feedChallenge: 'Lithium sulfate, cobalt/nickel refining wash waters, and heavy sodium sulfate fractional crystallization.',
    recommendedSeries: 'MVR Evaporator System & Twin-Tower ANRE-MVR3.5T',
    alloys: 'TA2 Titanium / 316L',
    referenceClients: 'Tianneng Group, Camel Group',
  },
  {
    id: 'agrochem',
    title: 'Agrochemical & Salt Separation',
    feedChallenge: 'High-TDS, corrosive ammonium chloride & ammonium sulfate mother liquors demanding chloride resistance.',
    recommendedSeries: 'Triple-Effect Crystallizer & MVR Salt-Sulfate Split',
    alloys: 'TA2 Titanium / Duplex 2205',
    referenceClients: 'Jiuyi Agrochemical, Fengle Agrochemical, China Salt Red Square',
  },
  {
    id: 'fgd',
    title: 'Power FGD Desulfurization',
    feedChallenge: 'Wet flue-gas desulfurization blowdown rich in gypsum scaling species and chlorides.',
    recommendedSeries: 'Multi-Effect Forced-Circulation Crystallizer',
    alloys: 'Duplex 2205 / TA2 Titanium',
    referenceClients: 'Longking Environment',
  },
  {
    id: 'leachate',
    title: 'Hazardous Waste & Landfill Leachate',
    feedChallenge: 'High-COD, multi-component membrane concentrates prone to foaming and fouling at ambient boiling.',
    recommendedSeries: 'Double-Effect & Forced-Circulation MVR',
    alloys: 'TA2 Titanium / Duplex 2205',
    referenceClients: 'Agile Environmental, Guozheng Environment, Delong Environmental',
  },
  {
    id: 'chem',
    title: 'Fine & Inorganic Chemicals',
    feedChallenge: 'Process salt recovery and reaction mother-liquor concentration across continuous production lines.',
    recommendedSeries: 'Triple-Effect Evaporator & MVR Evaporators',
    alloys: 'TA2 / 2205 / 316L',
    referenceClients: 'Tongling Zhengyuan, Fengri Metallurgy, JiuHong Chemical',
  },
  {
    id: 'pharma',
    title: 'Pharmaceuticals & Bio-Extracts',
    feedChallenge: 'Heat-sensitive intermediates, fermentation broths, and volatile organic solvent recovery.',
    recommendedSeries: 'Extraction & Concentration Equipment & TVR Falling-Film',
    alloys: '316L / 304 Sanitary',
    referenceClients: 'Libo Pharma, Bokang Biotech',
  },
  {
    id: 'export',
    title: 'Overseas Modular Turnkey Skids',
    feedChallenge: 'Pre-wired, FAT-witnessed multi-skid export deliveries for foreign process plants requiring rapid erection.',
    recommendedSeries: 'ANRE-MVR1.5T & Export Skid Vessels',
    alloys: 'TA2 / 316L / 304',
    referenceClients: 'Russia Industrial Vessel Export Dispatch',
  },
]

export const CLIENTS = [
  'Foxconn',
  'Infineon',
  'Tianneng Group',
  'Camel Group',
  'Longking Environment',
  'China Salt Red Square',
  'Agile Environmental',
  'Tongling Zhengyuan',
  'Jiuyi Agrochemical',
  'Fengle Agrochemical',
  'Huilong Rimeifu',
  'Fengri Metallurgy',
  'JiuHong Chemical',
  'Libo Pharma',
  'Bokang Biotech',
  'Guozheng Environment',
  'Delong Environmental',
  'Suoersi Optoelectronics',
  'Jinhe Industrial',
]

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'foxconn-ro',
    client: 'Foxconn Technology Park',
    sector: 'Semiconductor & Electronics RO',
    system: 'Four-Effect Forced-Circulation & RO Wastewater Concentration',
    img: '/images/cases/case-foxconn-4effect-ro-wastewater.jpg',
    alt: 'Four-effect stainless steel wastewater concentration towers supplied for Foxconn project',
    summary:
      'Engineered multi-effect stainless steel concentration train handling reverse osmosis brine discharge inside electronics fabrication facilities.',
  },
  {
    id: 'russia-fat',
    client: 'Overseas Client — Russia Project FAT',
    sector: 'Export Acceptance & Witnessed Inspection',
    system: 'Complete Modular Titanium & Alloy Evaporator Skids',
    img: '/images/cases/case-russia-fat-meeting-1.jpg',
    alt: 'International engineering delegation conducting witnessed FAT meeting at Runen facility',
    summary:
      'Overseas buyers conducted full dimensional checks, weld inspection documentation review, and witnessed Factory Acceptance Testing at our Lu’an assembly bay.',
  },
  {
    id: 'russia-dispatch',
    client: 'Russia Export Delivery — Flatbed Dispatch',
    sector: 'Overseas Complete Skids',
    system: 'Heavy Vessel Array Crated & Strapped on Multi-Axle Flatbeds',
    img: '/images/cases/case-russia-export-towers-6.jpg',
    alt: 'Stainless and titanium evaporator vessels loaded on flatbed trailer for Russia delivery',
    summary:
      'Multiple shop-tested separation chambers, heaters, and interconnecting manifolds secured for overland cross-border transit to the client plant.',
  },
  {
    id: 'nh4-2so4-4effect',
    client: 'Industrial Ammonium Sulfate Recovery',
    sector: 'Agrochemical & Salt Separation',
    system: 'Multi-Effect Forced-Circulation Ammonium Sulfate Crystallizer',
    img: '/images/cases/multi-effect-nh4-2so4-4effect.jpg',
    alt: 'Four-effect forced circulation crystallizer for ammonium sulfate wastewater',
    summary:
      'Continuous four-effect evaporative crystallization producing harvestable ammonium sulfate crystals while reclaiming distilled process condensate.',
  },
  {
    id: 'na2so4-3effect',
    client: 'High-TDS Sodium Sulfate Brine Plant',
    sector: 'Fine Chemicals & Metallurgy',
    system: 'Three-Effect Forced-Circulation Crystallizer',
    img: '/images/cases/multi-effect-na2so4-3effect.jpg',
    alt: 'Triple-effect evaporator towers installed on structural steel frame',
    summary:
      'Three-effect heat-integrated crystallizer designed to concentrate and crystallize sodium sulfate streams without exchanger tube plugging.',
  },
  {
    id: 'mvr-twin-tower',
    client: 'Continuous High-Salt ZLD Line',
    sector: 'Battery & New Energy Metallurgy',
    system: 'ANRE-MVR3.5T Twin-Tower Falling-Film & Crystallizer',
    img: '/images/products/anre-mvr-3-5t-twin-tower.jpg',
    alt: 'Twin-tower MVR falling film and forced circulation evaporation system',
    summary:
      'Combined falling-film pre-concentration and forced-circulation salt separation running on electrically driven mechanical vapor recompression.',
  },
]

export const CERTS: CertItem[] = [
  {
    id: 'cert-license',
    title: 'Business License',
    ref: 'USCC 91340100MA2RWGTP2B',
    kind: 'Corporate Registration',
    img: '/images/certificates/business-license-91340100MA2RWGTP2B.png',
    scope: 'Anhui Runen Environmental Technology Co., Ltd. official corporate registration.',
  },
  {
    id: 'cert-logo',
    title: 'Logo Copyright Registration',
    ref: 'No. 2025-F-00322249',
    kind: 'Copyright',
    img: '/images/certificates/logo-copyright-2025-F-00322249.png',
    scope: 'Registered ownership of the Runen Environment / ANRE brand mark.',
  },
  {
    id: 'cert-hightech',
    title: 'High-Tech Enterprise Certificate',
    ref: 'GR202134004788',
    kind: 'Provincial Qualification',
    img: '/images/certificates/high-tech-enterprise-GR202134004788.jpg',
    scope: 'Recognized High-Tech Enterprise status in Anhui Province.',
  },
  {
    id: 'cert-iso-en',
    title: 'ISO 9001:2015 Quality System (English)',
    ref: '117 19 QU 0267-03 R0S',
    kind: 'Quality Management',
    img: '/images/certificates/iso9001-2015-en.jpg',
    scope: 'Evaporator, heat exchanger, and pressure-vessel engineering & manufacturing.',
  },
  {
    id: 'cert-iso-cn',
    title: 'ISO 9001:2015 Quality System (Chinese)',
    ref: '117 19 QU 0267-03 R0S',
    kind: 'Quality Management',
    img: '/images/certificates/iso9001-2015-cn.jpg',
    scope: 'Chinese counterpart filing for registered ISO 9001:2015 quality management scope.',
  },
  {
    id: 'cert-patent-1',
    title: 'CNIPA Utility Patent',
    ref: 'ZL201920783786.7',
    kind: 'CNIPA Patent',
    img: '/images/certificates/patent-detail_53.png',
  },
  {
    id: 'cert-patent-2',
    title: 'CNIPA Utility Patent',
    ref: 'ZL201920783800.3',
    kind: 'CNIPA Patent',
    img: '/images/certificates/patent-detail_54.png',
  },
  {
    id: 'cert-patent-3',
    title: 'CNIPA Utility Patent',
    ref: 'ZL201920783724.4',
    kind: 'CNIPA Patent',
    img: '/images/certificates/patent-detail_55.png',
  },
  {
    id: 'cert-patent-4',
    title: 'CNIPA Utility Patent',
    ref: 'ZL201920783723.X',
    kind: 'CNIPA Patent',
    img: '/images/certificates/patent-detail_56.png',
  },
  {
    id: 'cert-patent-5',
    title: 'CNIPA Utility Patent',
    ref: 'ZL201920783725.9',
    kind: 'CNIPA Patent',
    img: '/images/certificates/patent-detail_57.png',
  },
  {
    id: 'cert-sw-1',
    title: 'Software Copyright',
    ref: '2021SR0934915',
    kind: 'Software Copyright',
    img: '/images/certificates/software-copyright-01-2021SR0934915.jpg',
  },
  {
    id: 'cert-sw-2',
    title: 'Software Copyright',
    ref: '2021SR0934865',
    kind: 'Software Copyright',
    img: '/images/certificates/software-copyright-02-2021SR0934865.jpg',
  },
  {
    id: 'cert-sw-3',
    title: 'Software Copyright',
    ref: '2021SR0934884',
    kind: 'Software Copyright',
    img: '/images/certificates/software-copyright-03-2021SR0934884.jpg',
  },
  {
    id: 'cert-sw-4',
    title: 'Software Copyright',
    ref: '2021SR0934883',
    kind: 'Software Copyright',
    img: '/images/certificates/software-copyright-04-2021SR0934883.jpg',
  },
  {
    id: 'cert-sw-5',
    title: 'Software Copyright',
    ref: '2021SR0933090',
    kind: 'Software Copyright',
    img: '/images/certificates/software-copyright-05-2021SR0933090.jpg',
  },
]

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'sizing',
    label: 'Sizing & Models',
    items: [
      {
        id: 'faq-models',
        q: 'What evaporator capacities and configurations do you manufacture?',
        a: 'We engineer single-effect, double-effect, triple-effect, quadruple-effect, TVR falling-film, MVR, and extraction/concentration systems spanning 50 to 30,000 kg/h alongside atmospheric process vessels.',
      },
      {
        id: 'faq-industries',
        q: 'Which industrial wastewater and recovery streams suit Runen systems?',
        a: 'Semiconductor & electronics RO reject, battery and new energy lithium/salt streams, fine chemicals, pharmaceuticals, agrochemicals, power FGD desulfurization blowdown, and high-salt hazardous leachate.',
      },
    ],
  },
  {
    id: 'customization',
    label: 'Alloys & Engineering',
    items: [
      {
        id: 'faq-alloys',
        q: 'Can you customize metallurgy, nozzle layouts, and automation skids?',
        a: 'Yes. All wetted components can be engineered in Titanium TA2, Duplex Steel 2205, SUS 316L, or SUS 304 matched to feed pH, chloride levels, and plant utility constraints.',
      },
      {
        id: 'faq-oem',
        q: 'Do you support OEM/ODM fabrication per customer process drawings?',
        a: 'Yes. Our workshop supports full mechanical fabrication, instrumentation skidding, pre-shipment pressure testing, and engineering datasheet documentation per approved project drawings.',
      },
    ],
  },
  {
    id: 'leadtimes',
    label: 'Pilot Testing & Delivery',
    items: [
      {
        id: 'faq-moq',
        q: 'What is your minimum order quantity and quotation validity window?',
        a: 'Minimum order is 1 complete evaporator skid or pilot experimental unit. Material-indexed technical proposals carry a standard 15-day quotation validity window.',
      },
      {
        id: 'faq-samples',
        q: 'Do you build laboratory or pilot experimental evaporator skids prior to scale-up?',
        a: 'Yes. We fabricate dedicated pilot and experimental concentration systems (quoted per specification, typical 60-90 day build cycle) in Lu’an so engineers verify foaming and boiling behavior before full-plant build.',
      },
      {
        id: 'faq-leadtime',
        q: 'What are standard fabrication lead times?',
        a: 'Standard production schedules ship complete evaporator skids in 60-80 days across our 1 automated and 2 custom fabrication lines (annual capacity ~20 sets), with documented progress milestones for urgent builds.',
      },
    ],
  },
  {
    id: 'inspection',
    label: 'Inspection & Support',
    items: [
      {
        id: 'faq-inspection',
        q: 'Are third-party inspections and witnessed Factory Acceptance Tests supported?',
        a: 'Yes. Incoming alloy PMI checks, weld NDT, hydrostatic shell tests, and buyer-witnessed FAT protocols are performed before export dispatch. Order-specific post-delivery technical engineering support is defined per contract (no fixed warranty period is provided).',
      },
    ],
  },
]

export const QC_STAGES = [
  {
    step: '01',
    title: 'Alloy PMI & Mill Traceability',
    desc: 'Positive Material Identification and mill certificates are verified on Titanium TA2, Duplex 2205, 316L and 304 plates prior to plasma cutting and rolling.',
  },
  {
    step: '02',
    title: 'Precision Rolling & Weld NDT',
    desc: 'Shells and calandria tube sheets undergo controlled CNC rolling, automatic Panasonic arc welding, and radiographic / penetrant NDT checks.',
  },
  {
    step: '03',
    title: 'Hydrostatic & Witnessed FAT',
    desc: 'Skids undergo pressure testing, loop simulation, and buyer- or third-party-witnessed Factory Acceptance Testing in our Lu’an bay.',
  },
  {
    step: '04',
    title: 'Export Packing & Engineering Support',
    desc: 'Units ship with complete inspection records, assembly manuals, and order-specific post-delivery engineering commissioning support.',
  },
]

export const CNC_MACHINERY = [
  { model: 'W11-20 x 2200', function: 'Heavy plate bending & shell rolling' },
  { model: 'W11-10 x 1600 / 12 x 1600', function: 'Medium-gauge cylinder & cone rolling' },
  { model: 'QC12Y-16 x 2500', function: 'Hydraulic plate shearing' },
  { model: 'C630-1 & CW6280A', function: 'Heavy industrial flange & nozzle turning' },
  { model: 'Z3050 x 16/1', function: 'Radial tube-sheet CNC drilling' },
  { model: 'Panasonic YC-300TSR', function: 'Automated TIG/MIG alloy welding' },
]

export const RND_PARTNERS = [
  'Hefei General Machinery Research Institute (HFGMRI)',
  'University of Science and Technology of China (USTC)',
  'Hefei University of Technology (HFUT)',
  'Hefei Chemical Design Institute',
]

export function modelForCapacity(cap: number): string {
  if (cap <= 500) return 'Extraction & Concentration Equipment'
  if (cap <= 1500) return 'ANRE-MVR1.5T Compact MVR Skid'
  if (cap <= 3500) return 'ANRE-MVR3.5T Twin-Tower MVR Evaporator'
  if (cap <= 5000) return 'Double-Effect Evaporator'
  return 'Triple-Effect Evaporator'
}

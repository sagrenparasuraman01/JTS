export type PageId = 'home' | 'about' | 'services' | 'contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  vehiclesCovered: string;
}

export interface CoverageArea {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  coordinates: {x: number; y: number};
}

export const COMPANY_INFO = {
  name: 'Jaydons Towing Services',
  address: '19B Anchor Street, Ladysmith, KwaZulu-Natal, South Africa',
  shortAddress: '19B Anchor Street, Ladysmith, KZN',
  phoneDisplay: '082 808 2686',
  phoneHref: 'tel:0828082686',
  whatsappNumber: '27828082686',
  whatsappHref: 'https://wa.me/27828082686',
  email: 'jaydonstowing@gmail.com',
  emailHref: 'mailto:jaydonstowing@gmail.com',
  experienceYears: 'Over 20 Years',
  copyright: '© 2026 Jaydons Towing Services. All Rights Reserved.',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=19B+Anchor+Street,+Ladysmith,+KwaZulu-Natal,+South+Africa&output=embed',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=19B+Anchor+Street,+Ladysmith,+KwaZulu-Natal,+South+Africa',
} as const;

export const IMAGES = {
  heroArrival: '/src/assets/images/hero_arrival_truck_1795894024299.jpg',
  accidentRecovery: '/src/assets/images/hero_accident_recovery_1795894024248.jpg',
  heavyTowing: '/src/assets/images/service_heavy_towing_1795894025327.jpg',
  lightTowing: '/src/assets/images/service_light_towing_1795894025550.jpg',
  siteClearance: '/src/assets/images/service_site_clearance_1795894025962.jpg',
  fleetDepot: '/src/assets/images/about_fleet_team_1795894026300.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'light-vehicle-towing',
    number: '01',
    title: 'Light Vehicle Towing',
    shortDescription:
      'Safe, damage-free flatbed and rollback towing for sedans, hatchbacks, bakkies, and SUVs.',
    detailedDescription:
      'Professional towing for cars, bakkies, SUVs, and other light motor vehicles across Ladysmith, the N3 corridor, and Durban. Our operators use modern rollback decks and wheel-tie restraint systems to protect low-clearance bumpers, drivetrains, and suspension components throughout transport.',
    benefits: [
      'Rollback flatbed loading suitable for passenger cars, 4x4 bakkies, and SUVs',
      'Non-abrasive wheel-strap securing with zero metal-on-paint contact',
      'Careful transport to repair centres, panel beaters, dealerships, or safe storage',
      'Experienced operators trained on both urban streets and highway shoulders',
    ],
    image: IMAGES.lightTowing,
    imageAlt: 'Jaydons Towing flatbed truck securing a dark SUV with wheel straps at twilight',
    vehiclesCovered: 'Cars · Bakkies · SUVs · Light Commercial Vans',
  },
  {
    id: 'heavy-vehicle-towing',
    number: '02',
    title: 'Heavy Vehicle Towing',
    shortDescription:
      'Dedicated heavy-duty underlift recovery and long-haul towing for trucks and commercial fleets.',
    detailedDescription:
      'Recovery and towing solutions for heavy motor vehicles and commercial vehicles operating along KwaZulu-Natal’s busiest freight corridors. Equipped for demanding N3 gradients and heavy commercial loads, our team coordinates safe hook-ups, axle protection, and reliable heavy transport.',
    benefits: [
      'Purpose-built heavy underlift and winch recovery equipment for commercial vehicles',
      'Safe drivetrain and driveline preparation prior to long-distance towing',
      'Dependable support for freight operators along the N3 Highway and regional routes',
      'Over 20 years of practical heavy recovery knowledge in varied terrain',
    ],
    image: IMAGES.heavyTowing,
    imageAlt: 'Heavy-duty black and red recovery truck towing a commercial semi-truck on a KZN mountain pass',
    vehiclesCovered: 'Trucks · Horse & Trailers · Buses · Commercial Fleets',
  },
  {
    id: 'accident-recovery',
    number: '03',
    title: 'Accident Recovery',
    shortDescription:
      'Controlled, safety-first recovery of collision-damaged vehicles from complex roadside and off-road scenes.',
    detailedDescription:
      'Professional recovery of accident-damaged vehicles, with strict attention to safety and proper handling. Whether a vehicle is immobilised in a highway lane, resting on an embankment, or structurally compromised, our experienced recovery specialists manage winching, stabilisation, and safe extraction.',
    benefits: [
      'Disciplined scene assessment and winch-controlled vehicle extraction',
      'Minimised secondary damage during lifting, loading, and transport',
      'Coordinated roadside safety lighting and high-visibility scene management',
      'Full documentation support and secure vehicle movement after collision',
    ],
    image: IMAGES.accidentRecovery,
    imageAlt: 'Night-time highway accident recovery operation loading a damaged sedan onto a hydraulic rollback truck',
    vehiclesCovered: 'Collision Vehicles · Embankment Extractions · Light & Heavy Incidents',
  },
  {
    id: 'accident-site-clearance',
    number: '04',
    title: 'Accident Site Clearance',
    shortDescription:
      'Prompt removal of damaged vehicles and roadway debris to help restore safe traffic flow.',
    detailedDescription:
      'Assistance with clearing accident scenes and removing damaged vehicles to help restore safe traffic flow on busy city roads and the N3 Highway. Our crew works methodically to clear wreckage, contain vehicle debris, and reopen lanes efficiently while maintaining perimeter safety.',
    benefits: [
      'Rapid lane clearance and removal of immobilised accident vehicles',
      'Sweeping and safe removal of collision debris from live traffic lanes',
      'High-visibility directional lighting and perimeter safety cones on site',
      'Proven experience working alongside traffic and emergency responders',
    ],
    image: IMAGES.siteClearance,
    imageAlt: 'Recovery crew securing an accident zone on a highway shoulder with directional arrow lighting and safety cones',
    vehiclesCovered: 'Urban Intersections · N3 Highway Lanes · Regional Arterials',
  },
  {
    id: 'roadside-assistance',
    number: '05',
    title: 'Roadside Assistance',
    shortDescription:
      'Dependable assistance for motorists stranded by mechanical faults, tyres, batteries, or unexpected breakdowns.',
    detailedDescription:
      'Reliable assistance for motorists experiencing vehicle breakdowns and unexpected roadside problems. When a mechanical failure, flat battery, or roadside fault leaves you stranded in Ladysmith, along the N3, or heading toward Durban, Jaydons Towing Services gets you and your vehicle to safety.',
    benefits: [
      'Direct phone dispatch connecting you straight to our recovery team on 082 808 2686',
      'Safe roadside assessment and immediate transition to flatbed towing if needed',
      'Coverage across Ladysmith, surrounding towns, the N3 corridor, and Durban',
      'Calm, courteous service focused on getting drivers and passengers out of harm’s way',
    ],
    image: IMAGES.heroArrival,
    imageAlt: 'Jaydons Towing flatbed recovery truck arriving along a misty KwaZulu-Natal highway at dusk',
    vehiclesCovered: 'Mechanical Breakdowns · Stranded Motorists · Highway Emergencies',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Over 20 Years of Industry Experience',
    description:
      'More than two decades of hands-on towing and recovery expertise across Ladysmith and KwaZulu-Natal.',
  },
  {
    number: '02',
    title: 'Light and Heavy Vehicle Recovery',
    description:
      'Versatile recovery fleet capable of handling everyday passenger cars, bakkies, SUVs, and heavy commercial trucks.',
  },
  {
    number: '03',
    title: 'Professional Accident Recovery',
    description:
      'Controlled winching, careful handling, and disciplined scene clearance after unexpected collisions.',
  },
  {
    number: '04',
    title: 'Reliable Roadside Assistance',
    description:
      'Prompt, practical support when mechanical faults or unexpected roadside emergencies strike.',
  },
  {
    number: '05',
    title: 'Extensive Operational Coverage',
    description:
      'Strategically positioned in Ladysmith to serve local routes, the N3 Highway corridor, Durban, and regional operations.',
  },
  {
    number: '06',
    title: 'Experienced and Dedicated Team',
    description:
      'Skilled operators committed to vehicle safety, clear communication, and dependable customer care.',
  },
];

export const COVERAGE_AREAS: CoverageArea[] = [
  {
    id: 'ladysmith',
    name: 'Ladysmith & Surrounding Areas',
    subtitle: 'Headquarters · 19B Anchor Street',
    description:
      'Our primary operations base in Ladysmith enables rapid local dispatch across town, industrial estates, and surrounding KwaZulu-Natal Midlands communities.',
    highlights: [
      'Headquarters at 19B Anchor Street, Ladysmith',
      'Local urban & industrial breakdown response',
      'Surrounding Midlands & regional feeder routes',
    ],
    coordinates: {x: 165, y: 112},
  },
  {
    id: 'n3-highway',
    name: 'N3 Highway Corridor',
    subtitle: 'Primary Freight & Passenger Artery',
    description:
      'Dedicated coverage along the N3 Highway for passenger vehicles, commercial fleets, and multi-vehicle accident recovery and lane clearance.',
    highlights: [
      'Heavy commercial & passenger recovery along the N3',
      'Accident site clearance to restore traffic flow',
      'Long-distance towing between inland and coastal hubs',
    ],
    coordinates: {x: 315, y: 185},
  },
  {
    id: 'durban',
    name: 'Durban & Surrounding Areas',
    subtitle: 'Coastal Metro & Port Corridor',
    description:
      'Full towing and recovery reach into Durban and surrounding coastal districts, connecting inland breakdowns seamlessly with coastal workshops and depots.',
    highlights: [
      'Metro & surrounding coastal recovery support',
      'Direct vehicle delivery to Durban panel beaters & dealers',
      'Commercial and light vehicle transport along the coast',
    ],
    coordinates: {x: 470, y: 270},
  },
  {
    id: 'regional',
    name: 'Regional Towing & Recovery',
    subtitle: 'KwaZulu-Natal & Beyond',
    description:
      'Coordinated regional vehicle recovery and long-haul towing for motorists, insurers, and transport fleets needing dependable cross-region assistance.',
    highlights: [
      'Regional point-to-point vehicle transport',
      'Light and heavy fleet recovery coordination',
      'Direct telephone dispatch on 082 808 2686',
    ],
    coordinates: {x: 245, y: 245},
  },
];

export interface RogueModel {
  id: string;
  name: string;
  tagline: string;
  msrp: number;
  image: string;
  badge?: string;
  highlights: string[];
  features: string[];
  drivetrain: string;
  mpg: string;
}

export const CTA_URL =
  'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Rogue';

export const rogueModels: RogueModel[] = [
  {
    id: 'sv',
    name: '2026.5 Rogue SV',
    tagline: 'The smart start.',
    msrp: 30090,
    image: '/image copy copy copy copy copy copy.png',
    highlights: ['8" Touchscreen', 'Safety Shield 360®', '18" Alloy Wheels', 'ProPILOT Assist'],
    features: [
      '201-hp VC-Turbo® 1.5L Engine',
      'Apple CarPlay® & Android Auto™',
      'Nissan Safety Shield® 360',
      'ProPILOT Assist',
      'Blind Spot Intervention',
      'Rear Cross Traffic Alert w/Rear Auto Braking',
      'NissanConnect® 8" Touch-Screen',
      '18" Aluminum Alloy Wheels',
    ],
    drivetrain: 'FWD / AWD',
    mpg: '29 City / 36 Hwy',
  },
  {
    id: 'dark-armor',
    name: '2026.5 Rogue Dark Armor',
    tagline: 'Bold style meets confident capability.',
    msrp: 32940,
    image: '/image copy copy copy copy copy copy copy.png',
    badge: 'New',
    highlights: ['Prima-Tex® Seats', 'Panoramic Moonroof', '19" Alloy Wheels', 'ProPILOT Assist'],
    features: [
      '201-hp VC-Turbo® 1.5L Engine',
      'Prima-Tex® Premium Seat Trim',
      'Dual Panel Panoramic Moonroof',
      '19" Aluminum-Alloy Wheels',
      'NissanConnect® 8" Touch-Screen',
      'ProPILOT Assist',
      'HD Intelligent Around View® Monitor',
      'Rear Sonar System',
    ],
    drivetrain: 'FWD',
    mpg: '29 City / 36 Hwy',
  },
  {
    id: 'rock-creek',
    name: '2026.5 Rogue Rock Creek',
    tagline: 'Built for the road less traveled.',
    msrp: 33990,
    image: '/image.png',
    badge: 'Adventure',
    highlights: ['Standard AWD', 'All-Terrain Tires', 'Rock Creek Leatherette', 'Off-Road Modes'],
    features: [
      'Standard Intelligent AWD',
      'Exclusive Rock Creek Leatherette Seats',
      '17" Dark-Painted Alloy Wheels w/ All-Terrain Tires',
      'Eco, Sport, Snow & Off-Road Drive Modes',
      'HD I-AVM with Off-Road Mode',
      'ProPILOT Assist',
      'NissanConnect® 8" Touch-Screen',
      'Rear Sonar System',
    ],
    drivetrain: 'AWD Standard',
    mpg: '27 City / 32 Hwy',
  },
  {
    id: 'platinum',
    name: '2026.5 Rogue Platinum',
    tagline: 'The pinnacle of refinement.',
    msrp: 38990,
    image: '/image copy copy copy copy copy copy copy.png',
    badge: 'Top Trim',
    highlights: [
      '12.3" Touchscreen',
      'Bose® 10-Speaker Audio',
      'Quilted Semi-Aniline Leather',
      '3D Around View® Monitor',
    ],
    features: [
      'Standard Intelligent AWD',
      'NissanConnect® 12.3" Touch-Screen Display',
      'Wireless Apple CarPlay® & Android Auto™',
      'Bose® Premium 10-Speaker Audio System',
      'Quilted Semi-Aniline Leather-Appointed Seats',
      'Dual Panel Panoramic Moonroof',
      'HD Enhanced Intelligent 3D Around View® Monitor',
      'Front & Rear Sonar System',
    ],
    drivetrain: 'AWD Standard',
    mpg: '28 City / 35 Hwy',
  },
];

export const keyFeatures = [
  {
    icon: 'shield',
    title: 'Nissan Safety Shield 360®',
    description:
      'Standard on every Rogue, with Automatic Emergency Braking, Blind Spot Warning, Rear Cross Traffic Alert, and more.',
  },
  {
    icon: 'navigation',
    title: 'ProPilot Assist®',
    description:
      'Available hands-on driving assistance technology helps manage steering, acceleration, and braking on highways.',
  },
  {
    icon: 'zap',
    title: '201-HP Turbo Engine',
    description:
      'The 1.5L VC-Turbo™ 3-cylinder engine delivers spirited performance with up to 36 MPG on the highway.',
  },
  {
    icon: 'smartphone',
    title: 'Connected Cabin',
    description:
      'Apple CarPlay®, Android Auto™, and available 12.3" touchscreen keep you connected on every drive.',
  },
  {
    icon: 'award',
    title: 'Intelligent AWD',
    description:
      'Torque-vectoring AWD with Snow, Eco, Sport, and Standard driving modes for confident control in all conditions.',
  },
  {
    icon: 'layout',
    title: 'Flexible Interior',
    description:
      'Divide-N-Hide® cargo system and available panoramic moonroof create a versatile, airy cabin for the whole family.',
  },
];

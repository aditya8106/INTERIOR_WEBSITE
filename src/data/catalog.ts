export const STUDIO_MEDIA = {
  living: '/src/assets/images/hero_luxury_living_1798708250676.jpg',
  villa: '/src/assets/images/project_modern_villa_1798708251437.jpg',
  bedroom: '/src/assets/images/project_minimal_bedroom_1798708251086.jpg',
  kitchen: '/src/assets/images/project_sculptural_kitchen_1798708251254.jpg',
  hospitality: '/src/assets/images/project_boutique_hospitality_1798708252645.jpg',
  atelier: '/src/assets/images/project_commercial_atelier_1798708253362.jpg',
};

export interface CategoryTile {
  slug: string;
  name: string;
  projectCategory?: string;
  coverImage: string;
  objectPosition?: string;
  designs: { id: string; title: string; image: string; areaName: string; price: number }[];
}

export const DESIGN_CATEGORIES: CategoryTile[] = [
  {
    slug: 'living-rooms',
    name: 'Living Rooms',
    projectCategory: 'Living Room Design',
    coverImage: STUDIO_MEDIA.living,
    designs: [
      { id: 'lr-1', title: 'Travertine Gallery Salon', image: STUDIO_MEDIA.living, areaName: 'Living Room', price: 18500 },
      { id: 'lr-2', title: 'Courtyard Glass Lounge', image: STUDIO_MEDIA.villa, areaName: 'Living Room', price: 22000 },
      { id: 'lr-3', title: 'Minimalist Bouclé Living', image: STUDIO_MEDIA.atelier, areaName: 'Living Room', price: 16000 },
      { id: 'lr-4', title: 'Vaulted Reception Hall', image: STUDIO_MEDIA.hospitality, areaName: 'Living Room', price: 24500 },
      { id: 'lr-5', title: 'Open Dining Salon', image: STUDIO_MEDIA.kitchen, areaName: 'Living Room', price: 19200 },
      { id: 'lr-6', title: 'Suite Private Lounge', image: STUDIO_MEDIA.bedroom, areaName: 'Living Room', price: 14800 },
    ],
  },
  {
    slug: 'villas',
    name: 'Villas',
    projectCategory: 'Villas',
    coverImage: STUDIO_MEDIA.villa,
    designs: [
      { id: 'vl-1', title: 'Reflection Pool Pavilion', image: STUDIO_MEDIA.villa, areaName: 'Villa Living', price: 42000 },
      { id: 'vl-2', title: 'Double-Height Salon', image: STUDIO_MEDIA.living, areaName: 'Villa Living', price: 38000 },
      { id: 'vl-3', title: 'Estate Marble Kitchen', image: STUDIO_MEDIA.kitchen, areaName: 'Modular Kitchen', price: 26500 },
      { id: 'vl-4', title: 'Coastal Master Wing', image: STUDIO_MEDIA.bedroom, areaName: 'Master Bedroom', price: 21500 },
      { id: 'vl-5', title: 'Private Arched Foyer', image: STUDIO_MEDIA.hospitality, areaName: 'Foyer & Entry', price: 19000 },
      { id: 'vl-6', title: 'Garden Executive Study', image: STUDIO_MEDIA.atelier, areaName: 'Home Office', price: 17500 },
    ],
  },
  {
    slug: 'kitchens',
    name: 'Kitchens',
    projectCategory: 'Kitchen Design',
    coverImage: STUDIO_MEDIA.kitchen,
    designs: [
      { id: 'kt-1', title: 'Calacatta Waterfall Island', image: STUDIO_MEDIA.kitchen, areaName: 'Modular Kitchen', price: 21000 },
      { id: 'kt-2', title: 'Pale Oak Concealed Kitchen', image: STUDIO_MEDIA.atelier, areaName: 'Modular Kitchen', price: 19500 },
      { id: 'kt-3', title: 'Courtyard Culinary Space', image: STUDIO_MEDIA.villa, areaName: 'Modular Kitchen', price: 23800 },
      { id: 'kt-4', title: 'Open Salon Breakfast Bar', image: STUDIO_MEDIA.living, areaName: 'Modular Kitchen', price: 18200 },
      { id: 'kt-5', title: 'Sculpted Plaster Range', image: STUDIO_MEDIA.hospitality, areaName: 'Modular Kitchen', price: 22400 },
      { id: 'kt-6', title: 'Minimalist Dry Pantry', image: STUDIO_MEDIA.bedroom, areaName: 'Modular Kitchen', price: 14500 },
    ],
  },
  {
    slug: 'bedrooms',
    name: 'Bedrooms',
    projectCategory: 'Bedroom Design',
    coverImage: STUDIO_MEDIA.bedroom,
    designs: [
      { id: 'br-1', title: 'Fluted Walnut Suite', image: STUDIO_MEDIA.bedroom, areaName: 'Master Bedroom', price: 16500 },
      { id: 'br-2', title: 'Ivory Limewash Sanctuary', image: STUDIO_MEDIA.living, areaName: 'Master Bedroom', price: 15200 },
      { id: 'br-3', title: 'Panoramic Glass Suite', image: STUDIO_MEDIA.villa, areaName: 'Master Bedroom', price: 19800 },
      { id: 'br-4', title: 'Quiet Study Bedroom', image: STUDIO_MEDIA.atelier, areaName: 'Guest Bedroom', price: 13200 },
      { id: 'br-5', title: 'Boutique Hotel Suite', image: STUDIO_MEDIA.hospitality, areaName: 'Guest Bedroom', price: 17400 },
      { id: 'br-6', title: 'Minimalist Linen Suite', image: STUDIO_MEDIA.kitchen, areaName: 'Guest Bedroom', price: 12900 },
    ],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    projectCategory: 'Hospitality',
    coverImage: STUDIO_MEDIA.hospitality,
    designs: [
      { id: 'hp-1', title: 'Travertine Arch Lobby', image: STUDIO_MEDIA.hospitality, areaName: 'Foyer & Entry', price: 48000 },
      { id: 'hp-2', title: 'Private Guest Pavilion', image: STUDIO_MEDIA.villa, areaName: 'Living Room', price: 36000 },
      { id: 'hp-3', title: 'VIP Member Lounge', image: STUDIO_MEDIA.living, areaName: 'Living Room', price: 32500 },
      { id: 'hp-4', title: 'Presidential Suite', image: STUDIO_MEDIA.bedroom, areaName: 'Master Bedroom', price: 29000 },
      { id: 'hp-5', title: 'Chef Table Gallery', image: STUDIO_MEDIA.kitchen, areaName: 'Dining Area', price: 27000 },
      { id: 'hp-6', title: 'Concierge Library', image: STUDIO_MEDIA.atelier, areaName: 'Home Office', price: 24000 },
    ],
  },
  {
    slug: 'home-offices',
    name: 'Home Offices',
    projectCategory: 'Commercial Interiors',
    coverImage: STUDIO_MEDIA.atelier,
    designs: [
      { id: 'ho-1', title: 'Brera Oak Library', image: STUDIO_MEDIA.atelier, areaName: 'Home Office', price: 14500 },
      { id: 'ho-2', title: 'Sunlit Studio Annex', image: STUDIO_MEDIA.living, areaName: 'Home Office', price: 15800 },
      { id: 'ho-3', title: 'Terrace Meeting Room', image: STUDIO_MEDIA.villa, areaName: 'Home Office', price: 18500 },
      { id: 'ho-4', title: 'Acoustic Study Suite', image: STUDIO_MEDIA.bedroom, areaName: 'Home Office', price: 12200 },
      { id: 'ho-5', title: 'Collector Reception', image: STUDIO_MEDIA.hospitality, areaName: 'Home Office', price: 21000 },
      { id: 'ho-6', title: 'Client Pantry Bar', image: STUDIO_MEDIA.kitchen, areaName: 'Home Office', price: 11800 },
    ],
  },
  {
    slug: 'modern-apartments',
    name: 'Apartments',
    projectCategory: 'Modern Apartments',
    coverImage: STUDIO_MEDIA.living,
    objectPosition: 'right center',
    designs: [
      { id: 'ap-1', title: 'Skyline Corner Residence', image: STUDIO_MEDIA.atelier, areaName: 'Living Room', price: 28000 },
      { id: 'ap-2', title: 'Compact Oak Kitchen', image: STUDIO_MEDIA.kitchen, areaName: 'Modular Kitchen', price: 15500 },
      { id: 'ap-3', title: 'Minimalist Master Suite', image: STUDIO_MEDIA.bedroom, areaName: 'Master Bedroom', price: 13800 },
      { id: 'ap-4', title: 'Sheer Light Salon', image: STUDIO_MEDIA.living, areaName: 'Living Room', price: 17500 },
      { id: 'ap-5', title: 'Private Balcony Deck', image: STUDIO_MEDIA.villa, areaName: 'Balcony Lounge', price: 9500 },
      { id: 'ap-6', title: 'Arrival Corridor', image: STUDIO_MEDIA.hospitality, areaName: 'Foyer & Entry', price: 8200 },
    ],
  },
  {
    slug: 'dining-spaces',
    name: 'Dining Spaces',
    projectCategory: 'Luxury Residential',
    coverImage: STUDIO_MEDIA.kitchen,
    objectPosition: 'left bottom',
    designs: [
      { id: 'dn-1', title: 'Marble Island Dining', image: STUDIO_MEDIA.kitchen, areaName: 'Dining Area', price: 13500 },
      { id: 'dn-2', title: 'Poolside Pavilion Table', image: STUDIO_MEDIA.villa, areaName: 'Dining Area', price: 16200 },
      { id: 'dn-3', title: 'Formal Travertine Salon', image: STUDIO_MEDIA.living, areaName: 'Dining Area', price: 15800 },
      { id: 'dn-4', title: 'Vaulted Wine Room', image: STUDIO_MEDIA.hospitality, areaName: 'Dining Area', price: 19400 },
      { id: 'dn-5', title: 'Library Breakfast Nook', image: STUDIO_MEDIA.atelier, areaName: 'Dining Area', price: 11200 },
      { id: 'dn-6', title: 'Warm Linen Banquette', image: STUDIO_MEDIA.bedroom, areaName: 'Dining Area', price: 12400 },
    ],
  },
  {
    slug: 'luxury-residential',
    name: 'Luxury Homes',
    projectCategory: 'Luxury Residential',
    coverImage: STUDIO_MEDIA.villa,
    objectPosition: 'left center',
    designs: [
      { id: 'lh-1', title: 'Maison Claire Estate', image: STUDIO_MEDIA.villa, areaName: 'Living Room', price: 34000 },
      { id: 'lh-2', title: 'Formal Gallery Hall', image: STUDIO_MEDIA.living, areaName: 'Living Room', price: 29500 },
      { id: 'lh-3', title: 'Architectural Kitchen', image: STUDIO_MEDIA.kitchen, areaName: 'Modular Kitchen', price: 22000 },
      { id: 'lh-4', title: 'Serene Primary Suite', image: STUDIO_MEDIA.bedroom, areaName: 'Master Bedroom', price: 18500 },
      { id: 'lh-5', title: 'Private Reading Room', image: STUDIO_MEDIA.atelier, areaName: 'Home Office', price: 16000 },
      { id: 'lh-6', title: 'Grand Entry Atrium', image: STUDIO_MEDIA.hospitality, areaName: 'Foyer & Entry', price: 24000 },
    ],
  },
  {
    slug: 'foyers-lobbies',
    name: 'Foyers & Lobbies',
    projectCategory: 'Hospitality',
    coverImage: STUDIO_MEDIA.hospitality,
    objectPosition: 'right center',
    designs: [
      { id: 'fy-1', title: 'Sculpted Limestone Foyer', image: STUDIO_MEDIA.hospitality, areaName: 'Foyer & Entry', price: 14800 },
      { id: 'fy-2', title: 'Sunlit Threshold Hall', image: STUDIO_MEDIA.living, areaName: 'Foyer & Entry', price: 12200 },
      { id: 'fy-3', title: 'Bronze Portal Entry', image: STUDIO_MEDIA.atelier, areaName: 'Foyer & Entry', price: 11600 },
      { id: 'fy-4', title: 'Garden Courtyard Entry', image: STUDIO_MEDIA.villa, areaName: 'Foyer & Entry', price: 15900 },
      { id: 'fy-5', title: 'Minimal Console Niche', image: STUDIO_MEDIA.bedroom, areaName: 'Foyer & Entry', price: 9400 },
      { id: 'fy-6', title: 'Gallery Passageway', image: STUDIO_MEDIA.kitchen, areaName: 'Foyer & Entry', price: 10800 },
    ],
  },
  {
    slug: 'wardrobes',
    name: 'Wardrobes',
    projectCategory: 'Bedroom Design',
    coverImage: STUDIO_MEDIA.bedroom,
    objectPosition: 'left center',
    designs: [
      { id: 'wd-1', title: 'Fluted Oak Dressing Suite', image: STUDIO_MEDIA.bedroom, areaName: 'Walk-In Wardrobe', price: 12500 },
      { id: 'wd-2', title: 'Full-Height Millwork Wall', image: STUDIO_MEDIA.atelier, areaName: 'Walk-In Wardrobe', price: 14200 },
      { id: 'wd-3', title: 'Concealed Panel Closet', image: STUDIO_MEDIA.kitchen, areaName: 'Walk-In Wardrobe', price: 11800 },
      { id: 'wd-4', title: 'Backlit Boutique Closet', image: STUDIO_MEDIA.hospitality, areaName: 'Walk-In Wardrobe', price: 16400 },
      { id: 'wd-5', title: 'Sheer Glass Gallery', image: STUDIO_MEDIA.living, areaName: 'Walk-In Wardrobe', price: 15000 },
      { id: 'wd-6', title: 'Suite Dressing Annex', image: STUDIO_MEDIA.villa, areaName: 'Walk-In Wardrobe', price: 13600 },
    ],
  },
  {
    slug: 'commercial',
    name: 'Commercial',
    projectCategory: 'Commercial Interiors',
    coverImage: STUDIO_MEDIA.atelier,
    objectPosition: 'right bottom',
    designs: [
      { id: 'cm-1', title: 'Executive Stone Atelier', image: STUDIO_MEDIA.atelier, areaName: 'Home Office', price: 31000 },
      { id: 'cm-2', title: 'Architectural Showroom', image: STUDIO_MEDIA.hospitality, areaName: 'Foyer & Entry', price: 44000 },
      { id: 'cm-3', title: 'Private Client Salon', image: STUDIO_MEDIA.living, areaName: 'Living Room', price: 36500 },
      { id: 'cm-4', title: 'Courtyard Studio Wing', image: STUDIO_MEDIA.villa, areaName: 'Living Room', price: 41000 },
      { id: 'cm-5', title: 'Hospitality Bar Counter', image: STUDIO_MEDIA.kitchen, areaName: 'Dining Area', price: 24500 },
      { id: 'cm-6', title: 'Quiet Focus Suite', image: STUDIO_MEDIA.bedroom, areaName: 'Home Office', price: 19500 },
    ],
  },
];

export interface PackageTier {
  id: string;
  code: string;
  name: string;
  areaRange: string;
  timeline: string;
  basePrice: number;
  image: string;
  includedAreas: string[];
  highlights: string[];
}

export const HOME_PACKAGES: PackageTier[] = [
  {
    id: 'pkg-1bhk',
    code: '1 BHK',
    name: 'Studio Residence',
    areaRange: '600 – 900 sq ft',
    timeline: '6 Weeks',
    basePrice: 28000,
    image: STUDIO_MEDIA.bedroom,
    includedAreas: ['Living Room', '1 Bedroom', 'Modular Kitchen', 'Foyer & Lighting'],
    highlights: ['3D Concept Renders', 'Custom Wardrobes', 'Warm Cove Lighting', 'Turnkey Handover'],
  },
  {
    id: 'pkg-2bhk',
    code: '2 BHK',
    name: 'Modern Apartment',
    areaRange: '1,000 – 1,450 sq ft',
    timeline: '8 Weeks',
    basePrice: 46000,
    image: STUDIO_MEDIA.kitchen,
    includedAreas: ['Living & Dining', '2 Bedrooms', 'Calacatta Kitchen', '2 Bathrooms'],
    highlights: ['Full Space Planning', 'Rift-Oak Millwork', 'Furniture Curation', 'Site Supervision'],
  },
  {
    id: 'pkg-3bhk',
    code: '3 BHK',
    name: 'Signature Home',
    areaRange: '1,600 – 2,400 sq ft',
    timeline: '12 Weeks',
    basePrice: 74000,
    image: STUDIO_MEDIA.living,
    includedAreas: ['Grand Salon', '3 Suites', 'Island Kitchen', 'Study & Walk-In Closet'],
    highlights: ['Bespoke Stonework', 'Acoustic Paneling', 'Circadian Dimming', 'Styling & Art'],
  },
  {
    id: 'pkg-villa',
    code: '4 BHK Villa',
    name: 'Private Estate',
    areaRange: '3,200 – 5,500 sq ft',
    timeline: '18 Weeks',
    basePrice: 145000,
    image: STUDIO_MEDIA.villa,
    includedAreas: ['Double-Height Living', '4 Suites', 'Show & Wet Kitchen', 'Courtyard Terrace'],
    highlights: ['Architectural Renewal', 'Italian Atelier Sourcing', 'Smart Home Control', 'Dedicated Architect'],
  },
  {
    id: 'pkg-penthouse',
    code: 'Penthouse',
    name: 'Bespoke Sanctuary',
    areaRange: '4,500+ sq ft',
    timeline: '24 Weeks',
    basePrice: 220000,
    image: STUDIO_MEDIA.hospitality,
    includedAreas: ['Sky Gallery', 'All Private Suites', 'Wine & Dining Bar', 'Private Office'],
    highlights: ['Quarry Slab Selection', 'Custom Upholstery', 'Museum-Grade Lighting', 'White-Glove Handover'],
  },
];

export interface AreaAddon {
  id: string;
  name: string;
  price: number;
  image: string;
  note: string;
}

export const AREA_ADDONS: AreaAddon[] = [
  { id: 'area-living', name: 'Living Room', price: 14500, image: STUDIO_MEDIA.living, note: 'Seating, wall paneling & lighting' },
  { id: 'area-master', name: 'Master Bedroom', price: 12000, image: STUDIO_MEDIA.bedroom, note: 'Bed, headboard & drapery' },
  { id: 'area-guest', name: 'Guest Bedroom', price: 9500, image: STUDIO_MEDIA.bedroom, note: 'Minimalist joinery & linens' },
  { id: 'area-kitchen', name: 'Modular Kitchen', price: 18000, image: STUDIO_MEDIA.kitchen, note: 'Stone island & oak cabinetry' },
  { id: 'area-dining', name: 'Dining Area', price: 8500, image: STUDIO_MEDIA.kitchen, note: 'Statement table & pendant' },
  { id: 'area-wardrobe', name: 'Walk-In Wardrobe', price: 10500, image: STUDIO_MEDIA.bedroom, note: 'Glass-front illuminated closets' },
  { id: 'area-office', name: 'Home Office', price: 9000, image: STUDIO_MEDIA.atelier, note: 'Oak library & stone desk' },
  { id: 'area-foyer', name: 'Foyer & Entry', price: 6500, image: STUDIO_MEDIA.hospitality, note: 'Sculpted plinth & cove light' },
  { id: 'area-balcony', name: 'Balcony Lounge', price: 7200, image: STUDIO_MEDIA.villa, note: 'Decking & outdoor seating' },
  { id: 'area-lighting', name: 'Lighting Design', price: 5800, image: STUDIO_MEDIA.hospitality, note: 'Dimming scenes & architectural coves' },
  { id: 'area-ceiling', name: 'False Ceiling', price: 4800, image: STUDIO_MEDIA.living, note: 'Shadow gaps & acoustic finishes' },
  { id: 'area-bathroom', name: 'Luxury Bathroom', price: 11200, image: STUDIO_MEDIA.villa, note: 'Travertine vanity & brass fixtures' },
];

export const FINISH_MULTIPLIERS = {
  Essential: 1,
  Signature: 1.25,
  Bespoke: 1.55,
} as const;

export type FinishTier = keyof typeof FINISH_MULTIPLIERS;

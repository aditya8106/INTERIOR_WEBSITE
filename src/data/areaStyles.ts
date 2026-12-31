import { STUDIO_MEDIA } from './catalog.ts';

export interface AreaStyleItem {
  id: string;
  areaId: string;
  styleName: string;
  subtitle: string;
  palette: string;
  price: number;
  image: string;
  objectPosition: string;
}

export interface RoomAreaDefinition {
  id: string;
  name: string;
  shortLabel: string;
  heroImage: string;
  basePrice: number;
  styles: AreaStyleItem[];
}

const STYLE_TEMPLATES = [
  {
    key: 'warm-minimalist',
    name: 'Warm Minimalist',
    subtitle: 'Soft ivory plaster & clean architectural lines',
    palette: 'Ivory · Pale Oak · Brass',
    priceFactor: 1.0,
    pos: 'center center',
  },
  {
    key: 'quiet-travertine',
    name: 'Quiet Travertine',
    subtitle: 'Honed open-pored stone & sculptural curves',
    palette: 'Roman Travertine · Linen',
    priceFactor: 1.18,
    pos: 'left center',
  },
  {
    key: 'japandi-serenity',
    name: 'Japandi Serenity',
    subtitle: 'Low timber profiles with diffused daylight',
    palette: 'White Oak · Warm Sand',
    priceFactor: 1.08,
    pos: 'right center',
  },
  {
    key: 'mediterranean-calm',
    name: 'Modern Mediterranean',
    subtitle: 'Arched limestone portals & airy sheer drapery',
    palette: 'Chalk · Limestone · Olive',
    priceFactor: 1.22,
    pos: 'center top',
  },
  {
    key: 'parisian-contemporary',
    name: 'Parisian Contemporary',
    subtitle: 'Herringbone floors & champagne metal accents',
    palette: 'Cream · Smoked Oak · Gold',
    priceFactor: 1.28,
    pos: 'center bottom',
  },
  {
    key: 'sculptural-limestone',
    name: 'Sculptural Limestone',
    subtitle: 'Monolithic stone planes with hidden cove glow',
    palette: 'Limestone · Alabaster',
    priceFactor: 1.32,
    pos: 'left top',
  },
  {
    key: 'nordic-oak',
    name: 'Nordic Pale Oak',
    subtitle: 'Rift-cut timber millwork & soft wool weaves',
    palette: 'Ash Oak · Off-White',
    priceFactor: 1.04,
    pos: 'right top',
  },
  {
    key: 'wabi-sabi',
    name: 'Artisanal Wabi-Sabi',
    subtitle: 'Hand-troweled limewash & raw organic ceramics',
    palette: 'Clay · Raw Linen · Stone',
    priceFactor: 1.15,
    pos: 'left bottom',
  },
  {
    key: 'champagne-classic',
    name: 'Champagne Classic',
    subtitle: 'Refined symmetry with brushed bronze hardware',
    palette: 'Champagne · Warm Grey',
    priceFactor: 1.35,
    pos: 'right bottom',
  },
  {
    key: 'gallery-monochrome',
    name: 'Gallery Monochrome',
    subtitle: 'Museum-grade lighting & quiet tonal contrast',
    palette: 'Pure White · Charcoal · Oak',
    priceFactor: 1.25,
    pos: 'center center',
  },
];

function buildAreaStyles(
  areaId: string,
  basePrice: number,
  imagePool: string[]
): AreaStyleItem[] {
  return STYLE_TEMPLATES.map((tpl, idx) => ({
    id: `${areaId}-${tpl.key}`,
    areaId,
    styleName: tpl.name,
    subtitle: tpl.subtitle,
    palette: tpl.palette,
    price: Math.round((basePrice * tpl.priceFactor) / 100) * 100,
    image: imagePool[idx % imagePool.length],
    objectPosition: tpl.pos,
  }));
}

export const ROOM_AREAS: RoomAreaDefinition[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    shortLabel: 'Living Room',
    heroImage: STUDIO_MEDIA.living,
    basePrice: 14500,
    styles: buildAreaStyles('living-room', 14500, [
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.kitchen,
      STUDIO_MEDIA.bedroom,
    ]),
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    shortLabel: 'Bedroom',
    heroImage: STUDIO_MEDIA.bedroom,
    basePrice: 12000,
    styles: buildAreaStyles('bedroom', 12000, [
      STUDIO_MEDIA.bedroom,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.kitchen,
    ]),
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    shortLabel: 'Kitchen',
    heroImage: STUDIO_MEDIA.kitchen,
    basePrice: 18000,
    styles: buildAreaStyles('kitchen', 18000, [
      STUDIO_MEDIA.kitchen,
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.bedroom,
    ]),
  },
  {
    id: 'dining',
    name: 'Dining Area',
    shortLabel: 'Dining',
    heroImage: STUDIO_MEDIA.kitchen,
    basePrice: 9500,
    styles: buildAreaStyles('dining', 9500, [
      STUDIO_MEDIA.kitchen,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.bedroom,
    ]),
  },
  {
    id: 'villa-pavilion',
    name: 'Villa Pavilion',
    shortLabel: 'Villa',
    heroImage: STUDIO_MEDIA.villa,
    basePrice: 36000,
    styles: buildAreaStyles('villa-pavilion', 36000, [
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.kitchen,
      STUDIO_MEDIA.bedroom,
      STUDIO_MEDIA.atelier,
    ]),
  },
  {
    id: 'home-office',
    name: 'Home Office',
    shortLabel: 'Office',
    heroImage: STUDIO_MEDIA.atelier,
    basePrice: 9800,
    styles: buildAreaStyles('home-office', 9800, [
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.bedroom,
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.kitchen,
    ]),
  },
  {
    id: 'foyer',
    name: 'Foyer & Lobby',
    shortLabel: 'Foyer',
    heroImage: STUDIO_MEDIA.hospitality,
    basePrice: 8200,
    styles: buildAreaStyles('foyer', 8200, [
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.kitchen,
      STUDIO_MEDIA.bedroom,
    ]),
  },
  {
    id: 'wardrobe',
    name: 'Walk-In Wardrobe',
    shortLabel: 'Wardrobe',
    heroImage: STUDIO_MEDIA.bedroom,
    basePrice: 10800,
    styles: buildAreaStyles('wardrobe', 10800, [
      STUDIO_MEDIA.bedroom,
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.kitchen,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.villa,
    ]),
  },
  {
    id: 'bathroom',
    name: 'Luxury Bathroom',
    shortLabel: 'Bathroom',
    heroImage: STUDIO_MEDIA.villa,
    basePrice: 11500,
    styles: buildAreaStyles('bathroom', 11500, [
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.kitchen,
      STUDIO_MEDIA.bedroom,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.atelier,
    ]),
  },
  {
    id: 'balcony',
    name: 'Balcony Lounge',
    shortLabel: 'Balcony',
    heroImage: STUDIO_MEDIA.villa,
    basePrice: 7400,
    styles: buildAreaStyles('balcony', 7400, [
      STUDIO_MEDIA.villa,
      STUDIO_MEDIA.living,
      STUDIO_MEDIA.atelier,
      STUDIO_MEDIA.bedroom,
      STUDIO_MEDIA.hospitality,
      STUDIO_MEDIA.kitchen,
    ]),
  },
];

import type { Project, Service, Testimonial, BlogPost, Enquiry } from '../src/types/index.ts';

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_luxury_living_1798708250676.jpg',
  villa: '/src/assets/images/project_modern_villa_1798708251437.jpg',
  bedroom: '/src/assets/images/project_minimal_bedroom_1798708251086.jpg',
  kitchen: '/src/assets/images/project_sculptural_kitchen_1798708251254.jpg',
  hospitality: '/src/assets/images/project_boutique_hospitality_1798708252645.jpg',
  atelier: '/src/assets/images/project_commercial_atelier_1798708253362.jpg',
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-villa-solenne',
    title: 'Villa Solenne',
    slug: 'villa-solenne',
    category: 'Villas',
    location: 'Palm Jumeirah, Dubai',
    area_sqm: '1,180 sqm',
    year: '2025',
    client_type: 'Private Residence',
    summary:
      'A sunlit coastal pavilion where pale limestone, slatted oak ceilings, and calm water reflections erase the boundary between architecture and landscape.',
    description:
      'Commissioned for a private family seeking serenity away from the energy of the city, Villa Solenne reimagines Gulf coastal living through quiet Mediterranean restraint. Expansive frameless glazing disappears into concealed pockets, uniting the double-volume living pavilion directly with a twenty-meter reflection pool.',
    design_approach:
      'Every sightline was aligned to capture the shifting morning and twilight reflections across honed stone surfaces. Concealed perimeter coves warm the slatted oak planes after dusk while keeping ceilings entirely free of visual clutter.',
    materials: [
      'Honed Roman Travertine',
      'Smoked White Oak',
      'Belgian Linen',
      'Brushed Champagne Brass',
    ],
    cover_image: STUDIO_IMAGES.villa,
    images: [
      {
        id: 'img-sol-1',
        image_url: STUDIO_IMAGES.villa,
        caption: 'Evening pavilion opening onto the courtyard reflection pool',
        display_order: 1,
      },
      {
        id: 'img-sol-2',
        image_url: STUDIO_IMAGES.hero,
        caption: 'Double-height main reception salon with travertine feature wall',
        display_order: 2,
      },
      {
        id: 'img-sol-3',
        image_url: STUDIO_IMAGES.kitchen,
        caption: 'Monolithic Calacatta island overlooking the garden terrace',
        display_order: 3,
      },
      {
        id: 'img-sol-4',
        image_url: STUDIO_IMAGES.bedroom,
        caption: 'Primary suite framed by fluted walnut and limewash plaster',
        display_order: 4,
      },
    ],
    featured: true,
    published: true,
    display_order: 1,
    created_at: '2025-11-12T09:00:00Z',
  },
  {
    id: 'proj-travertine-salon',
    title: 'The Travertine Salon',
    slug: 'the-travertine-salon',
    category: 'Living Room Design',
    location: 'Nassim Road, Singapore',
    area_sqm: '420 sqm',
    year: '2025',
    client_type: 'Private Penthouse',
    summary:
      'Double-height monolithic travertine planes softened by curved bouclé seating, floor-to-ceiling sheer drapery, and diffused morning light.',
    description:
      'Conceived as a tranquil gallery for living, The Travertine Salon balances monumental volume with intimate human warmth. Floor-to-ceiling ivory sheers temper the equatorial sun into a soft, luminous veil across pale oak herringbone flooring.',
    design_approach:
      'We sculpted custom low-profile seating arcs to echo the fluid movement of the sheer drapery, anchoring the room around a solid honed stone plinth and a singular hand-troweled plaster relief.',
    materials: [
      'Unfilled Ivory Travertine',
      'Hand-Woven Bouclé',
      'Pale Oak Herringbone',
      'Lime Plaster',
    ],
    cover_image: STUDIO_IMAGES.hero,
    images: [
      {
        id: 'img-trav-1',
        image_url: STUDIO_IMAGES.hero,
        caption: 'Primary living gallery illuminated by diffused morning light',
        display_order: 1,
      },
      {
        id: 'img-trav-2',
        image_url: STUDIO_IMAGES.villa,
        caption: 'Indoor-outdoor lounge extension facing the reflection pool',
        display_order: 2,
      },
      {
        id: 'img-trav-3',
        image_url: STUDIO_IMAGES.atelier,
        caption: 'Quiet reading alcove beside bronze-framed glazing',
        display_order: 3,
      },
      {
        id: 'img-trav-4',
        image_url: STUDIO_IMAGES.kitchen,
        caption: 'Adjacent culinary island carved from Calacatta marble',
        display_order: 4,
      },
    ],
    featured: true,
    published: true,
    display_order: 2,
    created_at: '2025-10-18T11:30:00Z',
  },
  {
    id: 'proj-calacatta-kitchen',
    title: 'Calacatta Pavilion Kitchen',
    slug: 'calacatta-pavilion-kitchen',
    category: 'Kitchen Design',
    location: 'Brera District, Milan',
    area_sqm: '195 sqm',
    year: '2024',
    client_type: 'Private Residence',
    summary:
      'A monolithic honed marble island framed by full-height pale oak millwork and a sculptural hand-finished lime plaster hood.',
    description:
      'Rather than treating the kitchen as a utilitarian back-of-house room, Calacatta Pavilion transforms culinary space into the serene architectural heart of a historic Milanese apartment overlooking a private garden courtyard.',
    design_approach:
      'Appliances and storage vanish seamlessly behind floor-to-ceiling rift-cut oak panels. A single block of Calacatta Viola anchors the floor plan with warm, muted veining.',
    materials: [
      'Calacatta Viola Marble',
      'Rift-Cut White Oak',
      'Unlacquered Brass',
      'Mineral Lime Plaster',
    ],
    cover_image: STUDIO_IMAGES.kitchen,
    images: [
      {
        id: 'img-cal-1',
        image_url: STUDIO_IMAGES.kitchen,
        caption: 'Waterfall marble island and sculpted plaster range hood',
        display_order: 1,
      },
      {
        id: 'img-cal-2',
        image_url: STUDIO_IMAGES.atelier,
        caption: 'Connecting reading study framed in architectural bronze',
        display_order: 2,
      },
      {
        id: 'img-cal-3',
        image_url: STUDIO_IMAGES.hero,
        caption: 'Open-plan dining and living volume beyond the island',
        display_order: 3,
      },
      {
        id: 'img-cal-4',
        image_url: STUDIO_IMAGES.villa,
        caption: 'Garden threshold extending culinary hosting outdoors',
        display_order: 4,
      },
    ],
    featured: true,
    published: true,
    display_order: 3,
    created_at: '2025-08-22T14:00:00Z',
  },
  {
    id: 'proj-sanctuary-suite',
    title: 'Sanctuary Suite 09',
    slug: 'sanctuary-suite-09',
    category: 'Bedroom Design',
    location: 'Jumeirah Bay, Dubai',
    area_sqm: '145 sqm',
    year: '2025',
    client_type: 'Private Master Suite',
    summary:
      'Fluted walnut wainscoting meets soft ivory limewash plaster in a restorative suite bathed in linear afternoon shadows.',
    description:
      'Designed as a quiet counterpoint to travel-heavy schedules, Sanctuary Suite 09 layers tactile natural fibers with muted architectural warmth. Floating timber bedside volumes preserve an uninterrupted sense of floor space.',
    design_approach:
      'Acoustic harmony and circadian lighting guided every junction—from hand-blown glass pendants on slender brass drops to double-layered linen drapery for complete stillness.',
    materials: [
      'Fluted Pale Walnut',
      'Limewash Plaster',
      'Organic Linen',
      'Hand-Knotted Wool Rug',
    ],
    cover_image: STUDIO_IMAGES.bedroom,
    images: [
      {
        id: 'img-sanc-1',
        image_url: STUDIO_IMAGES.bedroom,
        caption: 'Low-profile linen platform bed and fluted timber headboard wall',
        display_order: 1,
      },
      {
        id: 'img-sanc-2',
        image_url: STUDIO_IMAGES.hero,
        caption: 'Private lounge annex with floor-to-ceiling sheer glazing',
        display_order: 2,
      },
      {
        id: 'img-sanc-3',
        image_url: STUDIO_IMAGES.atelier,
        caption: 'Morning dressing library and sculptural travertine desk',
        display_order: 3,
      },
      {
        id: 'img-sanc-4',
        image_url: STUDIO_IMAGES.hospitality,
        caption: 'Vaulted travertine corridor entering the private sanctuary',
        display_order: 4,
      },
    ],
    featured: true,
    published: true,
    display_order: 4,
    created_at: '2025-07-10T08:45:00Z',
  },
  {
    id: 'proj-aura-hospitality',
    title: 'Vaults of Aura Lobby',
    slug: 'vaults-of-aura-lobby',
    category: 'Hospitality',
    location: 'Downtown Dubai, UAE',
    area_sqm: '860 sqm',
    year: '2024',
    client_type: 'Boutique Hotel',
    summary:
      'Soaring travertine arches and concealed warm illumination frame a calm, museum-inspired arrival sanctuary for discerning travelers.',
    description:
      'Drawing on classic vaulted colonnades reinterpreted in pared-back limestone, this boutique hotel lobby replaces theatrical grandeur with architectural hush and tactile generosity.',
    design_approach:
      'Hidden uplighting traces the exact curvature of each masonry vault, inviting guests to linger in curved bouclé armchairs arranged like an intimate private residence.',
    materials: ['Split-Face Travertine', 'Carved Limestone', 'Raw Silk Rugs', 'Aged Bronze'],
    cover_image: STUDIO_IMAGES.hospitality,
    images: [
      {
        id: 'img-aura-1',
        image_url: STUDIO_IMAGES.hospitality,
        caption: 'Sculpted travertine arrival hall with concealed arch cove lighting',
        display_order: 1,
      },
      {
        id: 'img-aura-2',
        image_url: STUDIO_IMAGES.villa,
        caption: 'Adjacent courtyard terrace for private guest receptions',
        display_order: 2,
      },
      {
        id: 'img-aura-3',
        image_url: STUDIO_IMAGES.hero,
        caption: 'VIP salon lounge with curated sculptural seating',
        display_order: 3,
      },
      {
        id: 'img-aura-4',
        image_url: STUDIO_IMAGES.bedroom,
        caption: 'Signature guest suite wrapped in warm mineral plaster',
        display_order: 4,
      },
    ],
    featured: true,
    published: true,
    display_order: 5,
    created_at: '2025-05-19T16:10:00Z',
  },
  {
    id: 'proj-brera-study',
    title: 'Brera Private Study',
    slug: 'brera-private-study',
    category: 'Commercial Interiors',
    location: 'Via Solferino, Milan',
    area_sqm: '310 sqm',
    year: '2024',
    client_type: 'Executive Atelier',
    summary:
      'Bronze-framed panoramic glazing, custom white oak shelving, and a solid travertine writing table crafted for quiet reflection.',
    description:
      'Conceived for an art collector and private family office, the Brera Private Study balances architectural clarity with the warmth of a lived-in library overlooking the rooftops of northern Milan.',
    design_approach:
      'Natural north light illuminates curated stone sculptures inside full-height millwork, while bespoke acoustic plaster ceilings preserve library-grade silence.',
    materials: [
      'Honed Travertine Slab',
      'European White Oak',
      'Architectural Bronze',
      'Bouclé Upholstery',
    ],
    cover_image: STUDIO_IMAGES.atelier,
    images: [
      {
        id: 'img-brera-1',
        image_url: STUDIO_IMAGES.atelier,
        caption: 'Monolithic stone writing table framed by bespoke oak library',
        display_order: 1,
      },
      {
        id: 'img-brera-2',
        image_url: STUDIO_IMAGES.kitchen,
        caption: 'Private hospitality pantry crafted for client hosting',
        display_order: 2,
      },
      {
        id: 'img-brera-3',
        image_url: STUDIO_IMAGES.hospitality,
        caption: 'Sculpted limestone arrival gallery for visiting collectors',
        display_order: 3,
      },
      {
        id: 'img-brera-4',
        image_url: STUDIO_IMAGES.hero,
        caption: 'Sunlit executive reception lounge overlooking Brera',
        display_order: 4,
      },
    ],
    featured: true,
    published: true,
    display_order: 6,
    created_at: '2025-03-04T10:00:00Z',
  },
  {
    id: 'proj-ardmore-apartment',
    title: 'Ardmore Park Residence',
    slug: 'ardmore-park-residence',
    category: 'Modern Apartments',
    location: 'Orchard, Singapore',
    area_sqm: '340 sqm',
    year: '2024',
    client_type: 'Private Apartment',
    summary:
      'An airy high-rise sanctuary uniting warm white plaster surfaces, concealed oak storage, and soft woven natural textures.',
    description:
      'Reimagining a conventional four-bedroom city apartment as an expansive gallery home, Ardmore Park Residence opens every interior threshold toward lush canopy views and quiet daylight.',
    design_approach:
      'By unifying floor finishes in pale European oak and removing redundant partitions, sightlines extend twenty-four meters from the arrival foyer straight into the sunlit salon.',
    materials: ['Wide-Plank European Oak', 'Mineral Plaster', 'Travertine Plinths', 'Linen Voile'],
    cover_image: STUDIO_IMAGES.atelier,
    images: [
      {
        id: 'img-ard-1',
        image_url: STUDIO_IMAGES.atelier,
        caption: 'Sunlit corner study overlooking the treetops',
        display_order: 1,
      },
      {
        id: 'img-ard-2',
        image_url: STUDIO_IMAGES.bedroom,
        caption: 'Quiet guest sanctuary rendered in warm ivory hues',
        display_order: 2,
      },
      {
        id: 'img-ard-3',
        image_url: STUDIO_IMAGES.kitchen,
        caption: 'Compact architectural kitchen crafted in rift-cut oak',
        display_order: 3,
      },
      {
        id: 'img-ard-4',
        image_url: STUDIO_IMAGES.hero,
        caption: 'Main sky-residence living area bathed in sheer daylight',
        display_order: 4,
      },
    ],
    featured: false,
    published: true,
    display_order: 7,
    created_at: '2025-01-14T12:20:00Z',
  },
  {
    id: 'proj-maison-claire',
    title: 'Maison Claire',
    slug: 'maison-claire',
    category: 'Luxury Residential',
    location: 'Emirates Hills, Dubai',
    area_sqm: '920 sqm',
    year: '2024',
    client_type: 'Private Estate',
    summary:
      'A calm residential estate composed of pale limestone thresholds, custom European upholstery, and intimate sunlit courtyards.',
    description:
      'Maison Claire elevates family living through quiet proportion and tactile endurance. Each floor transitions smoothly from formal hosting rooms into serene private sleeping quarters.',
    design_approach:
      'Material restraint ties every wing of the estate together—limited intentionally to four honest elements that deepen in character over decades.',
    materials: ['Limestone Pavers', 'Brushed Champagne Brass', 'Smoked Oak', 'Raw Bouclé'],
    cover_image: STUDIO_IMAGES.villa,
    images: [
      {
        id: 'img-claire-1',
        image_url: STUDIO_IMAGES.kitchen,
        caption: 'Central family kitchen bathed in courtyard morning light',
        display_order: 1,
      },
      {
        id: 'img-claire-2',
        image_url: STUDIO_IMAGES.hero,
        caption: 'Formal lounge framed by full-height limestone drapery',
        display_order: 2,
      },
      {
        id: 'img-claire-3',
        image_url: STUDIO_IMAGES.villa,
        caption: 'Courtyard reflection terrace at golden hour',
        display_order: 3,
      },
      {
        id: 'img-claire-4',
        image_url: STUDIO_IMAGES.bedroom,
        caption: 'Private primary wing dressed in organic Belgian linen',
        display_order: 4,
      },
    ],
    featured: false,
    published: true,
    display_order: 8,
    created_at: '2024-11-28T09:15:00Z',
  },
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'svc-residential',
    title: 'Residential Interior Design',
    slug: 'residential-interior-design',
    short_description:
      'Bespoke architectural interiors for private homes, penthouses, and estates shaped around how you live.',
    description:
      'We design complete residential environments grounded in calm proportion, natural light, and timeless materiality. From initial spatial choreography to final art placement, every room reflects the quiet rhythms of its inhabitants.',
    deliverables: [
      'Concept & Spatial Direction',
      'Material & Finish Palettes',
      'Bespoke Millwork Detailing',
      'Art & Styling Curation',
    ],
    image_url: STUDIO_IMAGES.hero,
    display_order: 1,
    published: true,
  },
  {
    id: 'svc-commercial',
    title: 'Commercial Interior Design',
    slug: 'commercial-interior-design',
    short_description:
      'Refined executive ateliers, private offices, galleries, and boutique retail environments.',
    description:
      'Our commercial interiors elevate brand presence through spatial restraint and enduring craftsmanship, creating memorable sanctuaries for teams, collectors, and guests alike.',
    deliverables: [
      'Brand-Aligned Spatial Planning',
      'Executive Suites & Libraries',
      'Acoustic & Lighting Strategy',
      'Custom Reception Architecture',
    ],
    image_url: STUDIO_IMAGES.atelier,
    display_order: 2,
    published: true,
  },
  {
    id: 'svc-space-planning',
    title: 'Space Planning',
    slug: 'space-planning',
    short_description:
      'Precision architectural flow optimization that maximizes daylight, sightlines, and serenity.',
    description:
      'Before a single material is selected, we rigorously study movement, solar orientation, and proportion to compose floor plans that feel effortlessly generous and intuitive.',
    deliverables: [
      'Architectural Layout Studies',
      'Circulation & Zoning Maps',
      'Furniture Scale Layouts',
      'Structural Coordination',
    ],
    image_url: STUDIO_IMAGES.villa,
    display_order: 3,
    published: true,
  },
  {
    id: 'svc-3d',
    title: '3D Visualization',
    slug: '3d-visualization',
    short_description:
      'Photorealistic light, shadow, and material studies before construction begins.',
    description:
      'Our visualization studio produces editorial-grade renderings and daylight simulations so you can experience every texture, stone vein, and brass reflection with total confidence prior to fabrication.',
    deliverables: [
      'High-Resolution Perspective Views',
      'Natural Daylight Simulations',
      'Material Board Pairing',
      'Animated Spatial Walkthroughs',
    ],
    image_url: STUDIO_IMAGES.hospitality,
    display_order: 4,
    published: true,
  },
  {
    id: 'svc-furniture',
    title: 'Furniture Selection',
    slug: 'furniture-selection',
    short_description:
      'Custom-designed millwork and curated heirloom pieces sourced across Italy and Scandinavia.',
    description:
      'We design signature sofas, stone plinths, and cabinetry exclusively for each commission, paired seamlessly with museum-worthy vintage finds and leading European ateliers.',
    deliverables: [
      'Custom Upholstery & Joinery',
      'European Atelier Sourcing',
      'Textile & Rug Curation',
      'White-Glove Procurement',
    ],
    image_url: STUDIO_IMAGES.bedroom,
    display_order: 5,
    published: true,
  },
  {
    id: 'svc-renovation',
    title: 'Renovation and Remodeling',
    slug: 'renovation-and-remodeling',
    short_description:
      'Thoughtful architectural renewal of historic residences, apartments, and coastal villas.',
    description:
      'Working closely with structural engineers and master craftspeople, we transform dated floor plans into serene contemporary homes while honoring original architectural character.',
    deliverables: [
      'Structural Reconfiguration',
      'Heritage Detail Preservation',
      'MEP & Smart Home Integration',
      'Quality Assurance Site Walks',
    ],
    image_url: STUDIO_IMAGES.kitchen,
    display_order: 6,
    published: true,
  },
  {
    id: 'svc-turnkey',
    title: 'Turnkey Interior Solutions',
    slug: 'turnkey-interior-solutions',
    short_description:
      'Single-point design, procurement, construction oversight, and final handover.',
    description:
      'For international clients seeking effortless execution, our turnkey division manages every contractor, artisan, schedule milestone, and installation down to the final ceramic vessel.',
    deliverables: [
      'Full Project Management',
      'Transparent Budget Tracking',
      'Dedicated Site Architects',
      'Complete Handover & Styling',
    ],
    image_url: STUDIO_IMAGES.villa,
    display_order: 7,
    published: true,
  },
  {
    id: 'svc-lighting',
    title: 'Lighting Design',
    slug: 'lighting-design',
    short_description:
      'Layered architectural illumination that sculpts plaster, stone, and quiet evening moods.',
    description:
      'Light is our primary architectural material. We engineer concealed coves, tunable warm scenes, and sculptural pendants that transition gracefully from bright morning clarity to candlelit calm.',
    deliverables: [
      'Architectural Cove Detailing',
      'Circadian Dimming Scenes',
      'Sculptural Fixture Selection',
      'On-Site Aiming & Commissioning',
    ],
    image_url: STUDIO_IMAGES.hospitality,
    display_order: 8,
    published: true,
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    client_name: 'Elena & Marcus Laurent',
    client_role: 'Private Collectors',
    location: 'Palm Jumeirah, Dubai',
    project_type: 'Full Villa Architecture & Turnkey',
    feedback:
      'Atelier Verre transformed a bare coastal shell into the calmest place our family has ever inhabited. Every morning the light moves across the limestone walls exactly as they predicted in our first study.',
    display_order: 1,
    published: true,
  },
  {
    id: 'test-2',
    client_name: 'Daniel Tan',
    client_role: 'Managing Partner',
    location: 'Nassim Road, Singapore',
    project_type: 'Penthouse Interior Design',
    feedback:
      'What impressed us most was their quiet discipline. Zero trend-chasing, transparent schedules every Friday, and craftsmanship at a standard rarely seen outside Milan.',
    display_order: 2,
    published: true,
  },
  {
    id: 'test-3',
    client_name: 'Sofia Conti',
    client_role: 'Founder, Conti Gallery',
    location: 'Brera, Milan',
    project_type: 'Executive Atelier & Residence',
    feedback:
      'They possess an extraordinary sensitivity to proportion and natural stone. Our private study and apartment feel effortless, timeless, and completely tailored to how we work and host.',
    display_order: 3,
    published: true,
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-travertine',
    title: 'The Return of Unfilled Travertine in Quiet Luxury Interiors',
    slug: 'return-of-unfilled-travertine',
    excerpt:
      'Why architects are turning away from mirror-polished marble in favor of raw, open-pored stone that ages with quiet grace.',
    content: `Over the past decade, luxury residential design has shifted unmistakably from spectacle toward stillness. Central to this evolution is unfilled Roman travertine—a stone valued precisely for the tiny natural striations and matte softness that polished synthetic surfaces erase.

When paired with limewash plaster and pale rift-cut oak, travertine diffuses equatorial glare into a calm, papery warmth. Rather than competing with art or landscape views, it acts as a quiet architectural canvas that feels cooler underfoot in summer and softly luminous under concealed evening coves.

In our studio, we specify matte-honed slabs cut along the vein to guide the eye across double-height rooms and monolithic kitchen islands, sealing the pores with breathable invisible mineral guards that preserve the tactile touch of real stone.`,
    cover_image: STUDIO_IMAGES.hero,
    category: 'Material Guides',
    author: 'Camille Moreau',
    read_time: '5 min read',
    published: true,
    created_at: '2025-11-04T09:00:00Z',
  },
  {
    id: 'blog-natural-light',
    title: 'Choreographing Natural Light Across Coastal Villa Plans',
    slug: 'choreographing-natural-light-coastal-villas',
    excerpt:
      'Designing living pavilions, deep overhangs, and reflection pools that respond gracefully from dawn to dusk.',
    content: `Before drawing a wall or choosing a sofa, we map the precise angle of sunlight across each season. In coastal climates, excessive glazing without deep architectural overhangs quickly creates harsh glare and reliance on heavy curtains.

By recessing frameless sliding doors beneath slatted oak soffits, Villa Solenne captures bounced daylight off the courtyard reflection pool without direct heat gain. Sheer Belgian linen filters the brightest midday hours while preserving uninterrupted views of olive canopies and water.

At twilight, low-glare floor grazers and 2400K architectural coves seamlessly assume the role of the sun—revealing the depth of every timber joint and limestone threshold.`,
    cover_image: STUDIO_IMAGES.villa,
    category: 'Space Planning',
    author: 'Lorenzo Ferraro',
    read_time: '6 min read',
    published: true,
    created_at: '2025-10-16T09:00:00Z',
  },
  {
    id: 'blog-restorative-bedrooms',
    title: 'Designing Restorative Bedrooms Without Visual Noise',
    slug: 'designing-restorative-bedrooms-without-visual-noise',
    excerpt:
      'How concealed storage, fluted walnut acoustics, and tactile organic textiles transform the modern primary suite.',
    content: `A truly luxurious bedroom rarely announces itself with ornament. Instead, it slows the pulse the moment you cross the threshold. That calm is achieved through disciplined subtraction: concealed wardrobe joinery, hardware-free pocket doors, and floating bedside volumes that free the floor plane.

Texture replaces color contrast. Soft ivory limewash walls, raw-edged Belgian linen bedding, and a hand-knotted wool rug create gentle visual layering that remains serene at every hour of the day.

Acoustic warmth completes the sanctuary—fluted pale walnut paneling absorbs echo while introducing subtle vertical rhythm behind the headboard.`,
    cover_image: STUDIO_IMAGES.bedroom,
    category: 'Luxury Living',
    author: 'Hannah Lim',
    read_time: '4 min read',
    published: true,
    created_at: '2025-09-29T09:00:00Z',
  },
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    id: 'enq-sample-1',
    client_name: 'Nadia Al-Mansoori',
    email: 'nadia.m@example.com',
    phone: '+971 50 482 1903',
    service_type: 'Turnkey Interior Solutions',
    project_budget: '$500k – $1M',
    project_location: 'Dubai Hills Estate',
    message:
      'We have recently acquired a 650 sqm shell villa and are looking for complete architectural interior design, custom joinery, and turnkey management beginning Q2.',
    status: 'new',
    created_at: '2025-11-28T13:15:00Z',
  },
];

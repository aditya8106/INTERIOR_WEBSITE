-- =============================================================================
-- Atelier Verre — Initial Editorial Seed Data
-- File: supabase/003_seed.sql
-- Purpose: Populates sample luxury projects, services, testimonials, and
--          journal posts. Replace image URLs with your Supabase Storage URLs
--          after uploading your final photography.
-- Run this third in the Supabase SQL Editor.
-- =============================================================================

-- Note: Replace the admin email below with your real Supabase Auth login email.
INSERT INTO public.admins (name, email, role)
VALUES ('Studio Director', 'admin@atelierverre.com', 'super_admin')
ON CONFLICT (email) DO NOTHING;

-- Projects
INSERT INTO public.projects (
  title, slug, category, location, area_sqm, year, client_type,
  summary, description, design_approach, materials, cover_image, featured, published, display_order
)
VALUES
  (
    'Villa Solenne',
    'villa-solenne',
    'Villas',
    'Palm Jumeirah, Dubai',
    '1,180 sqm',
    '2025',
    'Private Residence',
    'A sunlit coastal pavilion where pale limestone, slatted oak ceilings, and calm water reflections erase the boundary between architecture and landscape.',
    'Commissioned for a private family seeking serenity away from the energy of the city, Villa Solenne reimagines Gulf coastal living through quiet Mediterranean restraint. Expansive frameless glazing disappears into concealed pockets, uniting the double-volume living pavilion directly with a twenty-meter reflection pool.',
    'Every sightline was aligned to capture the shifting morning and twilight reflections across honed stone surfaces. Concealed perimeter coves warm the slatted oak planes after dusk while keeping ceilings entirely free of visual clutter.',
    ARRAY['Honed Roman Travertine', 'Smoked White Oak', 'Belgian Linen', 'Brushed Champagne Brass'],
    '/src/assets/images/project_modern_villa_1798708251437.jpg',
    TRUE, TRUE, 1
  ),
  (
    'The Travertine Salon',
    'the-travertine-salon',
    'Living Room Design',
    'Nassim Road, Singapore',
    '420 sqm',
    '2025',
    'Private Penthouse',
    'Double-height monolithic travertine planes softened by curved bouclé seating, floor-to-ceiling sheer drapery, and diffused morning light.',
    'Conceived as a tranquil gallery for living, The Travertine Salon balances monumental volume with intimate human warmth. Floor-to-ceiling ivory sheers temper the equatorial sun into a soft, luminous veil across herringbone oak flooring.',
    'We sculpted custom low-profile seating arcs to echo the fluid movement of the sheer drapery, anchoring the room around a solid honed stone plinth and a singular hand-troweled plaster relief.',
    ARRAY['Unfilled Ivory Travertine', 'Hand-Woven Bouclé', 'Pale Oak Herringbone', 'Lime Plaster'],
    '/src/assets/images/hero_luxury_living_1798708250676.jpg',
    TRUE, TRUE, 2
  ),
  (
    'Calacatta Pavilion Kitchen',
    'calacatta-pavilion-kitchen',
    'Kitchen Design',
    'Brera District, Milan',
    '195 sqm',
    '2024',
    'Private Residence',
    'A monolithic honed marble island framed by full-height pale oak millwork and a sculptural hand-finished lime plaster hood.',
    'Rather than treating the kitchen as a utilitarian back-of-house room, Calacatta Pavilion transforms culinary space into the serene architectural heart of a historic Milanese apartment overlooking a private garden courtyard.',
    'Appliances and storage vanish seamlessly behind floor-to-ceiling rift-cut oak panels. A single block of Calacatta Viola anchors the floor plan with warm, muted veining.',
    ARRAY['Calacatta Viola Marble', 'Rift-Cut White Oak', 'Unlacquered Brass', 'Mineral Lime Plaster'],
    '/src/assets/images/project_sculptural_kitchen_1798708251254.jpg',
    TRUE, TRUE, 3
  ),
  (
    'Sanctuary Suite 09',
    'sanctuary-suite-09',
    'Bedroom Design',
    'Jumeirah Bay, Dubai',
    '145 sqm',
    '2025',
    'Private Master Suite',
    'Fluted walnut wainscoting meets soft ivory limewash plaster in a restorative suite bathed in linear afternoon shadows.',
    'Designed as a quiet counterpoint to travel-heavy schedules, Sanctuary Suite 09 layers tactile natural fibers with muted architectural warmth. Floating timber bedside volumes preserve an uninterrupted sense of floor space.',
    'Acoustic harmony and circadian lighting guided every junction—from hand-blown glass pendants on slender brass drops to double-layered linen drapery for complete stillness.',
    ARRAY['Fluted Pale Walnut', 'Limewash Plaster', 'Organic Linen', 'Hand-Knotted Wool Rug'],
    '/src/assets/images/project_minimal_bedroom_1798708251086.jpg',
    TRUE, TRUE, 4
  ),
  (
    'Vaults of Aura Lobby',
    'vaults-of-aura-lobby',
    'Hospitality',
    'Downtown Dubai, UAE',
    '860 sqm',
    '2024',
    'Boutique Hotel',
    'Soaring travertine arches and concealed warm illumination frame a calm, museum-inspired arrival sanctuary for discerning travelers.',
    'Drawing on classic vaulted colonnades reinterpreted in pared-back limestone, this boutique hotel lobby replaces theatrical grandeur with architectural hush and tactile generosity.',
    'Hidden uplighting traces the exact curvature of each masonry vault, inviting guests to linger in curved bouclé armchairs arranged like an intimate private residence.',
    ARRAY['Split-Face Travertine', 'Carved Limestone', 'Raw Silk Rugs', 'Aged Bronze'],
    '/src/assets/images/project_boutique_hospitality_1798708252645.jpg',
    TRUE, TRUE, 5
  ),
  (
    'Brera Private Study',
    'brera-private-study',
    'Commercial Interiors',
    'Via Solferino, Milan',
    '310 sqm',
    '2024',
    'Executive Atelier',
    'Bronze-framed panoramic glazing, custom white oak shelving, and a solid travertine writing table crafted for quiet reflection.',
    'Conceived for an art collector and private family office, the Brera Private Study balances architectural clarity with the warmth of a lived-in library overlooking the rooftops of northern Milan.',
    'Natural north light illuminates curated stone sculptures inside full-height millwork, while bespoke acoustic plaster ceilings preserve library-grade silence.',
    ARRAY['Honed Travertine Slab', 'European White Oak', 'Architectural Bronze', 'Bouclé Upholstery'],
    '/src/assets/images/project_commercial_atelier_1798708253362.jpg',
    TRUE, TRUE, 6
  )
ON CONFLICT (slug) DO NOTHING;

-- Services
INSERT INTO public.services (title, slug, short_description, description, deliverables, image_url, display_order, published)
VALUES
  (
    'Residential Interior Design',
    'residential-interior-design',
    'Bespoke architectural interiors for private homes, penthouses, and estates shaped around how you live.',
    'We design complete residential environments grounded in calm proportion, natural light, and timeless materiality. From initial spatial choreography to final art placement, every room reflects the quiet rhythms of its inhabitants.',
    ARRAY['Concept & Spatial Direction', 'Material & Finish Palettes', 'Bespoke Millwork Detailing', 'Art & Styling Curation'],
    '/src/assets/images/hero_luxury_living_1798708250676.jpg',
    1, TRUE
  ),
  (
    'Commercial Interior Design',
    'commercial-interior-design',
    'Refined executive ateliers, private offices, galleries, and boutique retail environments.',
    'Our commercial interiors elevate brand presence through spatial restraint and enduring craftsmanship, creating memorable sanctuaries for teams, collectors, and guests alike.',
    ARRAY['Brand-Aligned Spatial Planning', 'Executive Suites & Libraries', 'Acoustic & Lighting Strategy', 'Custom Reception Architecture'],
    '/src/assets/images/project_commercial_atelier_1798708253362.jpg',
    2, TRUE
  ),
  (
    'Space Planning',
    'space-planning',
    'Precision architectural flow optimization that maximizes daylight, sightlines, and serenity.',
    'Before a single material is selected, we rigorously study movement, solar orientation, and proportion to compose floor plans that feel effortlessly generous and intuitive.',
    ARRAY['Architectural Layout Studies', 'Circulation & Zoning Maps', 'Furniture Scale Layouts', 'Structural Coordination'],
    '/src/assets/images/project_modern_villa_1798708251437.jpg',
    3, TRUE
  ),
  (
    '3D Visualization',
    '3d-visualization',
    'Photorealistic light, shadow, and material studies before construction begins.',
    'Our visualization studio produces editorial-grade renderings and daylight simulations so you can experience every texture, stone vein, and brass reflection with total confidence prior to fabrication.',
    ARRAY['High-Resolution Perspective Views', 'Natural Daylight Simulations', 'Material Board Pairing', 'Animated Spatial Walkthroughs'],
    '/src/assets/images/project_boutique_hospitality_1798708252645.jpg',
    4, TRUE
  ),
  (
    'Furniture Selection',
    'furniture-selection',
    'Custom-designed millwork and curated heirloom pieces sourced across Italy and Scandinavia.',
    'We design signature sofas, stone plinths, and cabinetry exclusively for each commission, paired seamlessly with museum-worthy vintage finds and leading European ateliers.',
    ARRAY['Custom Upholstery & Joinery', 'European Atelier Sourcing', 'Textile & Rug Curation', 'White-Glove Procurement'],
    '/src/assets/images/project_minimal_bedroom_1798708251086.jpg',
    5, TRUE
  ),
  (
    'Renovation and Remodeling',
    'renovation-and-remodeling',
    'Thoughtful architectural renewal of historic residences, apartments, and coastal villas.',
    'Working closely with structural engineers and master craftspeople, we transform dated floor plans into serene contemporary homes while honoring original architectural character.',
    ARRAY['Structural Reconfiguration', 'Heritage Detail Preservation', 'MEP & Smart Home Integration', 'Quality Assurance Site Walks'],
    '/src/assets/images/project_sculptural_kitchen_1798708251254.jpg',
    6, TRUE
  ),
  (
    'Turnkey Interior Solutions',
    'turnkey-interior-solutions',
    'Single-point design, procurement, construction oversight, and final handover.',
    'For international clients seeking effortless execution, our turnkey division manages every contractor, artisan, schedule milestone, and installation down to the final ceramic vessel.',
    ARRAY['Full Project Management', 'Transparent Budget Tracking', 'Dedicated Site Architects', 'Complete Handover & Styling'],
    '/src/assets/images/project_modern_villa_1798708251437.jpg',
    7, TRUE
  ),
  (
    'Lighting Design',
    'lighting-design',
    'Layered architectural illumination that sculpts plaster, stone, and quiet evening moods.',
    'Light is our primary architectural material. We engineer concealed coves, tunable warm scenes, and sculptural pendants that transition gracefully from bright morning clarity to candlelit calm.',
    ARRAY['Architectural Cove Detailing', 'Circadian Dimming Scenes', 'Sculptural Fixture Selection', 'On-Site Aiming & Commissioning'],
    '/src/assets/images/project_boutique_hospitality_1798708252645.jpg',
    8, TRUE
  )
ON CONFLICT (slug) DO NOTHING;

-- Testimonials
INSERT INTO public.testimonials (client_name, client_role, location, project_type, feedback, display_order, published)
VALUES
  (
    'Elena & Marcus Laurent',
    'Private Collectors',
    'Palm Jumeirah, Dubai',
    'Full Villa Architecture & Turnkey',
    'Atelier Verre transformed a bare coastal shell into the calmest place our family has ever inhabited. Every morning the light moves across the limestone walls exactly as they predicted in our first study.',
    1, TRUE
  ),
  (
    'Daniel Tan',
    'Managing Partner',
    'Nassim Road, Singapore',
    'Penthouse Interior Design',
    'What impressed us most was their quiet discipline. Zero trend-chasing, transparent schedules every Friday, and craftsmanship at a standard rarely seen outside Milan.',
    2, TRUE
  ),
  (
    'Sofia Conti',
    'Founder, Conti Gallery',
    'Brera, Milan',
    'Executive Atelier & Residence',
    'They possess an extraordinary sensitivity to proportion and natural stone. Our private study and apartment feel effortless, timeless, and completely tailored to how we work and host.',
    3, TRUE
  );

-- Journal / Blog Posts
INSERT INTO public.blog_posts (title, slug, excerpt, content, cover_image, category, author, read_time, published)
VALUES
  (
    'The Return of Unfilled Travertine in Quiet Luxury Interiors',
    'return-of-unfilled-travertine',
    'Why architects are turning away from mirror-polished marble in favor of raw, open-pored stone that ages with quiet grace.',
    'Over the past decade, luxury residential design has shifted unmistakably from spectacle toward stillness. Central to this evolution is unfilled Roman travertine—a stone valued precisely for the tiny natural striations and matte softness that polished synthetic surfaces erase.

When paired with limewash plaster and pale rift-cut oak, travertine diffuses equatorial glare into a calm, papery warmth. Rather than competing with art or landscape views, it acts as a quiet architectural canvas that feels cooler underfoot in summer and softly luminous under concealed evening coves.

In our studio, we specify matte-honed slabs cut along the vein to guide the eye across double-height rooms and monolithic kitchen islands, sealing the pores with breathable invisible mineral guards that preserve the tactile touch of real stone.',
    '/src/assets/images/hero_luxury_living_1798708250676.jpg',
    'Material Guides',
    'Camille Moreau',
    '5 min read',
    TRUE
  ),
  (
    'Choreographing Natural Light Across Coastal Villa Plans',
    'choreographing-natural-light-coastal-villas',
    'Designing living pavilions, deep overhangs, and reflection pools that respond gracefully from dawn to dusk.',
    'Before drawing a wall or choosing a sofa, we map the precise angle of sunlight across each season. In coastal climates, excessive glazing without deep architectural overhangs quickly creates harsh glare and reliance on heavy curtains.

By recessing frameless sliding doors beneath slatted oak soffits, Villa Solenne captures bounced daylight off the courtyard reflection pool without direct heat gain. Sheer Belgian linen filters the brightest midday hours while preserving uninterrupted views of olive canopies and water.

At twilight, low-glare floor grazers and 2400K architectural coves seamlessly assume the role of the sun—revealing the depth of every timber joint and limestone threshold.',
    '/src/assets/images/project_modern_villa_1798708251437.jpg',
    'Space Planning',
    'Lorenzo Ferraro',
    '6 min read',
    TRUE
  ),
  (
    'Designing Restorative Bedrooms Without Visual Noise',
    'designing-restorative-bedrooms-without-visual-noise',
    'How concealed storage, fluted walnut acoustics, and tactile organic textiles transform the modern primary suite.',
    'A truly luxurious bedroom rarely announces itself with ornament. Instead, it slows the pulse the moment you cross the threshold. That calm is achieved through disciplined subtraction: concealed wardrobe joinery, hardware-free pocket doors, and floating bedside volumes that free the floor plane.

Texture replaces color contrast. Soft ivory limewash walls, raw-edged Belgian linen bedding, and a hand-knotted wool rug create gentle visual layering that remains serene at every hour of the day.

Acoustic warmth completes the sanctuary—fluted pale walnut paneling absorbs echo while introducing subtle vertical rhythm behind the headboard.',
    '/src/assets/images/project_minimal_bedroom_1798708251086.jpg',
    'Luxury Living',
    'Hannah Lim',
    '4 min read',
    TRUE
  )
ON CONFLICT (slug) DO NOTHING;

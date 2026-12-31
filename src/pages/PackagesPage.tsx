import { usePageMeta } from '../lib/seo.ts';
import { PageHero } from '../components/PageHero.tsx';
import { PackagesSection } from '../components/PackagesSection.tsx';
import { STUDIO_MEDIA } from '../data/catalog.ts';

export function PackagesPage() {
  usePageMeta(
    'Packages & Estimate Builder',
    'Select 1 BHK, 2 BHK, 3 BHK, 4 BHK Villa, or Penthouse interior design packages and add custom room areas to your live estimate cart.'
  );

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker="Transparent Pricing"
        title="Packages & Area Builder"
        subtitle="Configure your home layout, switch finish tiers, and add individual rooms directly to your live estimate cart."
        image={STUDIO_MEDIA.kitchen}
      />
      <PackagesSection />
    </div>
  );
}

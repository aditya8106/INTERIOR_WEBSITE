import { usePageMeta } from '../lib/seo.ts';
import { PageHero } from '../components/PageHero.tsx';
import { AreaStyleExplorer } from '../components/AreaStyleExplorer.tsx';
import { STUDIO_MEDIA } from '../data/catalog.ts';

export function AreaStylesPage() {
  usePageMeta(
    'Area Styles Explorer',
    'Select any room area and browse 10 animated luxury interior styles per area with instant estimate cart additions.'
  );

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker="Interactive Style Finder"
        title="10 Styles for Every Area"
        subtitle="Pick a room below and explore ten distinct architectural directions crafted for calm modern living."
        image={STUDIO_MEDIA.living}
      />
      <AreaStyleExplorer />
    </div>
  );
}

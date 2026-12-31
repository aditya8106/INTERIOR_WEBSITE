import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { api } from '../lib/api.ts';
import { usePageMeta } from '../lib/seo.ts';
import { PROJECT_CATEGORIES, type Project } from '../types/index.ts';
import { PageHero } from '../components/PageHero.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { STUDIO_MEDIA } from '../data/catalog.ts';

export function ProjectsPage() {
  usePageMeta('Projects Portfolio', 'Selected residential villas, apartments, hospitality lobbies, kitchens, and private studies.');

  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getProjects()
      .then((data) => setProjects(data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker="Portfolio"
        title="Selected Works"
        subtitle="Filter commissions across residential, villa, hospitality, and commercial interiors."
        image={STUDIO_MEDIA.living}
      />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 md:px-10 lg:px-14">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#EAEAEA] pb-3.5"
        >
          {['All', ...PROJECT_CATEGORIES].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-1.5 text-xs whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'font-medium text-[#202020]' : 'text-[#777777] hover:text-[#202020]'
                }`}
              >
                {cat}
                {active && (
                  <motion.span
                    layoutId="projects-filter-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B89B72]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-[#777777]">Loading portfolio…</div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    data-cursor="Explore"
                    className="group block"
                  >
                    <div className="overflow-hidden bg-[#F8F7F4]">
                      <EditorialImage
                        src={project.cover_image}
                        alt={project.title}
                        containerClassName="aspect-[16/10] w-full"
                        className="transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <h2 className="font-display text-2xl font-normal text-[#202020] group-hover:text-[#947851]">
                        {project.title}
                      </h2>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#777777] group-hover:text-[#947851]" />
                    </div>
                    <p className="text-xs text-[#777777]">
                      {project.category} · {project.location}
                    </p>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  );
}

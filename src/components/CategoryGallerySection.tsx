import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DESIGN_CATEGORIES } from '../data/catalog.ts';
import { EditorialImage } from './EditorialImage.tsx';

export function CategoryGallerySection() {
  return (
    <section id="explore-categories" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#EAEAEA] pb-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[#947851]">Curated Portfolio</p>
            <h2 className="mt-1 font-display text-3xl font-normal text-[#202020] md:text-4xl">
              Categories
            </h2>
          </div>
          <div className="flex items-center gap-5 text-xs tracking-[0.08em]">
            <Link to="/styles" className="text-[#947851] transition-colors hover:text-[#202020]">
              Explore by Area →
            </Link>
            <Link to="/projects" className="text-[#777777] transition-colors hover:text-[#B89B72]">
              All Designs →
            </Link>
          </div>
        </div>

        {/* Uniform 4×3 Architectural Grid — Image-Only at Rest, Category Name & Frame Reveal on Hover */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {DESIGN_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.48,
                delay: (i % 4) * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                to={`/categories/${cat.slug}`}
                data-cursor="Explore"
                aria-label={`Explore ${cat.name} designs`}
                className="group relative block aspect-[4/3] w-full overflow-hidden border border-[#EAEAEA] bg-[#F8F7F4] transition-all duration-300 hover:border-[#B89B72] hover:shadow-[0_22px_45px_-20px_rgba(32,32,32,0.28)]"
              >
                <EditorialImage
                  src={cat.coverImage}
                  alt={cat.name}
                  containerClassName="h-full w-full"
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.12]"
                />

                {/* Animated champagne inner frame drawn on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 border border-[#DEC8A8]/0 transition-all duration-400 group-hover:inset-3.5 group-hover:border-[#DEC8A8]/75"
                />

                {/* Hover scrim — completely transparent at rest */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#1B1916]/0 transition-colors duration-350 group-hover:bg-[#1B1916]/62"
                />

                {/* Category Name strictly on hover */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-4 text-center opacity-0 transition-opacity duration-350 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="translate-y-3 font-display text-2xl font-normal tracking-wide text-white transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 md:text-[1.7rem]">
                    {cat.name}
                  </span>
                  <span className="mt-2 inline-flex translate-y-3 items-center gap-1 text-[10px] tracking-[0.16em] text-[#DEC8A8] transition-transform duration-400 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
                    Open Gallery <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

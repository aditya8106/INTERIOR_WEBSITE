import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DESIGN_CATEGORIES } from "../data/catalog.js";
import { EditorialImage } from "./EditorialImage.jsx";

function CategoryTile({ cat, index, total, className = "", imageClassName = "", compact = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: (index % 4) * 0.06,
        ease: [0.16, 1, 0.3, 1]
      }}
      className={`classic-frame group relative border border-[#DEDAD1] bg-white p-1.5 shadow-[0_18px_48px_-32px_rgba(32,32,32,0.22)] transition-all duration-300 hover:z-10 hover:border-[#B89B72] hover:shadow-[0_28px_60px_-28px_rgba(32,32,32,0.3)] md:p-2 ${className}`}
    >
      <Link
        to={`/categories/${cat.slug}`}
        data-cursor="Explore"
        aria-label={`Explore ${cat.name} designs`}
        className={`relative block h-full w-full overflow-hidden bg-[#F8F7F4] ${imageClassName}`}
      >
        <EditorialImage
          src={cat.coverImage}
          alt={cat.name}
          containerClassName="h-full w-full"
          style={cat.objectPosition ? { objectPosition: cat.objectPosition } : undefined}
          className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09]"
        />

        {/* Animated inner champagne drafting frame */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute border border-[#DEC8A8]/0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#DEC8A8]/90 ${
            compact ? "inset-1.5 group-hover:inset-2.5" : "inset-2 group-hover:inset-3.5"
          }`}
        />

        {/* Mobile touch-only label (hidden on md+ so desktop stays 100% image-only at rest) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/72 via-black/22 to-transparent p-2.5 md:hidden"
        >
          <span className={`font-display font-normal leading-tight text-white ${compact ? "text-base" : "text-lg"}`}>
            {cat.name}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#DEC8A8]" />
        </div>

        {/* Clean image at rest on desktop; deep warm architectural scrim on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[#181613]/0 transition-colors duration-400 group-hover:bg-[#181613]/62 md:block"
        />

        {/* Category title + index strictly on hover (desktop) */}
        <div className={`pointer-events-none absolute inset-0 hidden flex-col items-center justify-center text-center opacity-0 transition-opacity duration-350 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex ${compact ? "p-2.5" : "p-4"}`}>
          <span className="translate-y-2 text-[10px] tabular-nums tracking-[0.22em] text-[#DEC8A8] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span
            className={`mt-1.5 translate-y-3 font-display font-normal leading-tight tracking-wide text-white transition-transform duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${
              compact ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
            }`}
          >
            {cat.name}
          </span>
          <span className="mt-2 inline-flex translate-y-3 items-center gap-1 border-b border-[#DEC8A8]/75 pb-0.5 text-[10px] uppercase tracking-[0.14em] text-[#DEC8A8] transition-transform duration-500 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
            {compact ? "Open" : "Open Gallery"} <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function CategoryGallerySection() {
  const total = DESIGN_CATEGORIES.length;
  const c = DESIGN_CATEGORIES;

  return (
    <section
      id="explore-categories"
      className="border-b border-[#DEDAD1] bg-[#FCFBFA] bg-classic-grid py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8D4CC] pb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#947851]">
              Curated Portfolio
            </p>
            <h2 className="mt-1 font-display text-3xl font-normal text-[#202020] md:text-5xl">
              Categories
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.12em]">
            <Link
              to="/styles"
              className="border-b border-[#B89B72] pb-0.5 text-[#947851] transition-colors hover:border-[#202020] hover:text-[#202020]"
            >
              Explore by Area →
            </Link>
            <Link
              to="/projects"
              className="border-b border-transparent pb-0.5 text-[#777777] transition-colors hover:border-[#B89B72] hover:text-[#202020]"
            >
              All Designs →
            </Link>
          </div>
        </div>

        <div className="space-y-4 md:space-y-5">
          {/* Band 1: Hero Asymmetric Triad (6-col feature · 3-col portrait · 3-col stacked pair) */}
          {c[0] && c[1] && c[2] && c[3] && (
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-12 md:gap-4">
              <CategoryTile
                cat={c[0]}
                index={0}
                total={total}
                className="col-span-2 md:col-span-6 md:h-[460px]"
                imageClassName="aspect-[16/10] md:aspect-auto md:h-full"
              />
              <CategoryTile
                cat={c[1]}
                index={1}
                total={total}
                className="col-span-1 md:col-span-3 md:h-[460px]"
                imageClassName="aspect-[3/4] md:aspect-auto md:h-full"
              />
              <div className="col-span-1 flex flex-col gap-3.5 md:col-span-3 md:h-[460px] md:gap-4">
                <CategoryTile
                  cat={c[2]}
                  index={2}
                  total={total}
                  compact
                  className="flex-1 min-h-0"
                  imageClassName="aspect-[4/3] md:aspect-auto md:h-full"
                />
                <CategoryTile
                  cat={c[3]}
                  index={3}
                  total={total}
                  compact
                  className="flex-1 min-h-0"
                  imageClassName="aspect-[4/3] md:aspect-auto md:h-full"
                />
              </div>
            </div>
          )}

          {/* Band 2: Reversed Editorial Spread (3-col stacked pair · 3-col portrait · 6-col cinema) */}
          {c[4] && c[5] && c[6] && c[7] && (
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-12 md:gap-4">
              <div className="col-span-1 flex flex-col gap-3.5 md:col-span-3 md:h-[440px] md:gap-4">
                <CategoryTile
                  cat={c[4]}
                  index={4}
                  total={total}
                  compact
                  className="flex-1 min-h-0"
                  imageClassName="aspect-[4/3] md:aspect-auto md:h-full"
                />
                <CategoryTile
                  cat={c[5]}
                  index={5}
                  total={total}
                  compact
                  className="flex-1 min-h-0"
                  imageClassName="aspect-[4/3] md:aspect-auto md:h-full"
                />
              </div>
              <CategoryTile
                cat={c[6]}
                index={6}
                total={total}
                className="col-span-1 md:col-span-3 md:h-[440px]"
                imageClassName="aspect-[3/4] md:aspect-auto md:h-full"
              />
              <CategoryTile
                cat={c[7]}
                index={7}
                total={total}
                className="col-span-2 md:col-span-6 md:h-[440px]"
                imageClassName="aspect-[16/10] md:aspect-auto md:h-full"
              />
            </div>
          )}

          {/* Band 3: Architectural Colonnade (4-col wide · 2-col slim · 2-col slim · 4-col wide) */}
          {c[8] && c[9] && c[10] && c[11] && (
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-12 md:gap-4">
              <CategoryTile
                cat={c[8]}
                index={8}
                total={total}
                className="col-span-2 sm:col-span-1 md:col-span-4 md:h-[300px]"
                imageClassName="aspect-[4/3] md:aspect-auto md:h-full"
              />
              <CategoryTile
                cat={c[9]}
                index={9}
                total={total}
                compact
                className="col-span-1 md:col-span-2 md:h-[300px]"
                imageClassName="aspect-[3/4] md:aspect-auto md:h-full"
              />
              <CategoryTile
                cat={c[10]}
                index={10}
                total={total}
                compact
                className="col-span-1 md:col-span-2 md:h-[300px]"
                imageClassName="aspect-[3/4] md:aspect-auto md:h-full"
              />
              <CategoryTile
                cat={c[11]}
                index={11}
                total={total}
                className="col-span-2 sm:col-span-1 md:col-span-4 md:h-[300px]"
                imageClassName="aspect-[4/3] md:aspect-auto md:h-full"
              />
            </div>
          )}

          {/* Graceful fallback if extra categories are ever appended beyond 12 */}
          {total > 12 && (
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-4">
              {c.slice(12).map((cat, idx) => (
                <CategoryTile
                  key={cat.slug}
                  cat={cat}
                  index={12 + idx}
                  total={total}
                  imageClassName="aspect-[4/3]"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export { CategoryGallerySection };

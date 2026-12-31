import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DESIGN_CATEGORIES } from "../data/catalog.js";
import { EditorialImage } from "./EditorialImage.jsx";
function CategoryGallerySection() {
  return (
    <section
      id="explore-categories"
      className="border-b border-[#DEDAD1] bg-white bg-classic-grid py-14 md:py-18"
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

        {/* Stylish Flush Architectural Drafting Grid — Image-Only at Rest, Reveal Strictly on Hover */}
        <div className="grid grid-cols-2 border-l border-t border-[#D8D4CC] bg-white shadow-[0_24px_60px_-34px_rgba(32,32,32,0.2)] sm:grid-cols-3 lg:grid-cols-4">
          {DESIGN_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: (i % 4) * 0.04,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="classic-frame group border-b border-r border-[#D8D4CC] bg-white p-2 transition-colors duration-300 hover:z-10 hover:bg-[#FBF9F5] md:p-2.5"
            >
              <Link
                to={`/categories/${cat.slug}`}
                data-cursor="Explore"
                aria-label={`Explore ${cat.name} designs`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F8F7F4]"
              >
                <EditorialImage
                  src={cat.coverImage}
                  alt={cat.name}
                  containerClassName="h-full w-full"
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.13]"
                />

                {/* Animated inner champagne frame */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 border border-[#DEC8A8]/0 transition-all duration-400 group-hover:inset-3 group-hover:border-[#DEC8A8]/85"
                />

                {/* Hover scrim — completely clean image at rest */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#1B1916]/0 transition-colors duration-350 group-hover:bg-[#1B1916]/62"
                />

                {/* Category Name + Number strictly on hover */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-4 text-center opacity-0 transition-opacity duration-350 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="translate-y-2 text-[10px] tabular-nums tracking-[0.22em] text-[#DEC8A8] transition-transform duration-350 group-hover:translate-y-0">
                    {String(i + 1).padStart(2, "0")} / {String(DESIGN_CATEGORIES.length).padStart(2, "0")}
                  </span>
                  <span className="mt-1.5 translate-y-3 font-display text-2xl font-normal tracking-wide text-white transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 md:text-[1.75rem]">
                    {cat.name}
                  </span>
                  <span className="mt-2 inline-flex translate-y-3 items-center gap-1 border-b border-[#DEC8A8]/70 pb-0.5 text-[10px] uppercase tracking-[0.16em] text-[#DEC8A8] transition-transform duration-400 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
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
export { CategoryGallerySection };

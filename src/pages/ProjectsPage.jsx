import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { api } from "../lib/api.js";
import { usePageMeta } from "../lib/seo.js";
import { PROJECT_CATEGORIES } from "../types/index.js";
import { PageHero } from "../components/PageHero.jsx";
import { EditorialImage } from "../components/EditorialImage.jsx";
import { STUDIO_MEDIA } from "../data/catalog.js";
function ProjectsPage() {
  usePageMeta("Projects Portfolio", "Selected residential villas, apartments, hospitality lobbies, kitchens, and private studies.");
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.getProjects().then((data) => setProjects(data)).finally(() => setLoading(false));
  }, []);
  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);
  return <div className="bg-white text-[#202020]">
      <PageHero
    kicker="Portfolio"
    title="Selected Works"
    subtitle="Filter commissions across residential, villa, hospitality, and commercial interiors."
    image={STUDIO_MEDIA.living}
  />

      <section className="bg-classic-grid py-10 md:py-14">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div
    role="tablist"
    aria-label="Filter projects by category"
    className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#EAEAEA] pb-3.5"
  >
          {["All", ...PROJECT_CATEGORIES].map((cat) => {
    const active = selectedCategory === cat;
    return <button
      key={cat}
      role="tab"
      aria-selected={active}
      type="button"
      onClick={() => setSelectedCategory(cat)}
      className={`relative pb-1.5 text-xs whitespace-nowrap shrink-0 transition-colors ${active ? "font-medium text-[#202020]" : "text-[#777777] hover:text-[#202020]"}`}
    >
                {cat}
                {active && <motion.span
      layoutId="projects-filter-underline"
      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B89B72]"
    />}
              </button>;
  })}
        </div>

        {loading ? <div className="py-12 text-center text-sm text-[#777777]">Loading portfolio…</div> : <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => <motion.article
    key={project.id}
    layout
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96 }}
    whileHover={{ y: -4 }}
    transition={{ duration: 0.35 }}
  >
                  <Link
    to={`/projects/${project.slug}`}
    data-cursor="Explore"
    className="classic-frame group block border border-[#DEDAD1] bg-white p-1.5 transition-all duration-300 hover:border-[#B89B72] hover:shadow-[0_18px_40px_-20px_rgba(32,32,32,0.18)]"
  >
                    <div className="overflow-hidden bg-[#F8F7F4]">
                      <EditorialImage
    src={project.cover_image}
    alt={project.title}
    containerClassName="aspect-[4/3] w-full"
    className="transition-transform duration-700 group-hover:scale-[1.08]"
  />
                    </div>
                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="font-display text-2xl font-normal text-[#202020] transition-colors group-hover:text-[#947851]">
                          {project.title}
                        </h2>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#777777] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#947851]" />
                      </div>
                      <p className="mt-1 text-xs text-[#777777]">
                        {project.category} · {project.location}
                      </p>
                    </div>
                  </Link>
                </motion.article>)}
            </AnimatePresence>
          </motion.div>}
        </div>
      </section>
    </div>;
}
export {
  ProjectsPage
};

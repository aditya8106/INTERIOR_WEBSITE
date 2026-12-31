import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialImage } from "./EditorialImage.jsx";
const STUDIO_GRID = [
  {
    src: "/src/assets/images/project_modern_villa_1798708251437.jpg",
    alt: "Contemporary luxury villa pavilion opening to courtyard pool",
    label: "Villa Solenne",
    meta: "Dubai"
  },
  {
    src: "/src/assets/images/project_sculptural_kitchen_1798708251254.jpg",
    alt: "Monolithic Calacatta marble kitchen island",
    label: "Calacatta Kitchen",
    meta: "Milan"
  },
  {
    src: "/src/assets/images/project_commercial_atelier_1798708253362.jpg",
    alt: "Executive atelier library and travertine desk",
    label: "Oak Atelier",
    meta: "Singapore"
  },
  {
    src: "/src/assets/images/project_minimal_bedroom_1798708251086.jpg",
    alt: "Minimalist ivory master bedroom suite",
    label: "Quiet Suite",
    meta: "Paris"
  }
];
function SpatialIntro3D() {
  const stageRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.9 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const handlePointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };
  return <section
    id="studio-intro"
    onMouseMove={handlePointerMove}
    onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-[#EAEAEA] bg-[#FCFBFA] bg-classic-grid py-12 md:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Compact Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#947851]">The Studio</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] font-normal leading-[1.06] text-[#202020]">
              Spaces sculpted in light and proportion.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5E5E]">
              Independent interior architecture in travertine, pale oak, and luminous plaster since 2012.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {[
                { value: "14+", label: "Years" },
                { value: "120+", label: "Projects" },
                { value: "3", label: "Studios" }
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="classic-frame border border-[#DEDAD1] bg-white px-3 py-2.5 transition-colors hover:border-[#B89B72]"
                >
                  <p className="font-display text-2xl leading-none tabular-nums text-[#202020]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.08em] text-[#777777]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 bg-[#202020] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#B89B72]"
              >
                About Studio
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#explore-categories"
                className="text-[11px] uppercase tracking-[0.1em] text-[#777777] transition-colors hover:text-[#202020]"
              >
                Browse Categories →
              </a>
            </div>
          </motion.div>

          {/* Big Classic 2×2 Architectural Image Grid with 3D Pointer Tilt */}
          <div
            ref={stageRef}
            data-cursor="Tilt"
            className="lg:col-span-8"
            style={{ perspective: 1600 }}
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {STUDIO_GRID.map((tile, idx) => (
                <motion.div
                  key={tile.label}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="classic-frame group border border-[#DEDAD1] bg-white p-2 shadow-[0_18px_45px_-28px_rgba(32,32,32,0.2)] transition-all duration-300 hover:border-[#B89B72] hover:shadow-[0_26px_54px_-24px_rgba(32,32,32,0.28)]"
                >
                  <div className="overflow-hidden bg-[#F8F7F4]">
                    <EditorialImage
                      src={tile.src}
                      alt={tile.alt}
                      containerClassName="aspect-[4/3] w-full"
                      loading={idx < 2 ? "eager" : "lazy"}
                      className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09]"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2 px-1.5 pb-1 pt-3">
                    <p className="font-display text-xl text-[#202020] transition-colors group-hover:text-[#947851]">
                      {tile.label}
                    </p>
                    <p className="text-[11px] tabular-nums tracking-[0.06em] text-[#777777]">
                      0{idx + 1} · {tile.meta}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>;
}
export {
  SpatialIntro3D
};

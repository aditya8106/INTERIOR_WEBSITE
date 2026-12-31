import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialImage } from "./EditorialImage.jsx";

function SpatialIntro3D() {
  const sectionRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22, mass: 0.85 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22, mass: 0.85 });

  // Whole-stage 3D tilt driven by cursor position
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  // Individual Z-layer parallax offsets for true layered depth
  const mainX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const mainY = useTransform(smoothY, [-0.5, 0.5], [-9, 9]);

  const topRightX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const topRightY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  const bottomLeftX = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const bottomLeftY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const plaqueX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const plaqueY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const handlePointerMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="studio-intro"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-[#EAEAEA] bg-[#FCFBFA] bg-classic-grid py-14 md:py-20"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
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

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                to="/about"
                className="group inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#202020] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#B89B72] sm:px-5"
              >
                About Studio
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#explore-categories"
                className="inline-flex min-h-[42px] items-center justify-center border border-[#DEDAD1] bg-white px-3 text-[11px] uppercase tracking-[0.1em] text-[#5E5E5E] transition-colors hover:text-[#202020] sm:min-h-0 sm:border-0 sm:bg-transparent sm:px-0 sm:text-[#777777]"
              >
                Categories →
              </a>
            </div>
          </motion.div>

          {/* Clean Mobile Showcase Stack (zero overlap on touch phones) */}
          <div className="space-y-2.5 sm:hidden">
            <div className="border border-[#DEDAD1] bg-white p-1.5 shadow-[0_18px_40px_-28px_rgba(32,32,32,0.22)]">
              <EditorialImage
                src="/src/assets/images/project_modern_villa_1798708251437.jpg"
                alt="Contemporary luxury villa pavilion opening to courtyard pool"
                containerClassName="aspect-[4/3] w-full"
                loading="eager"
              />
              <div className="flex items-baseline justify-between px-1 pb-0.5 pt-2">
                <p className="font-display text-lg text-[#202020]">Villa Solenne</p>
                <p className="text-[10px] tracking-[0.06em] text-[#777777]">01 / Spatial Study</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="border border-[#DEDAD1] bg-white p-1.5">
                <EditorialImage
                  src="/src/assets/images/project_sculptural_kitchen_1798708251254.jpg"
                  alt="Monolithic Calacatta marble kitchen island"
                  containerClassName="aspect-[4/3] w-full"
                  loading="eager"
                />
                <p className="px-1 pb-0.5 pt-1.5 text-[10px] text-[#5E5E5E]">Calacatta Pavilion</p>
              </div>
              <div className="border border-[#DEDAD1] bg-white p-1.5">
                <EditorialImage
                  src="/src/assets/images/project_commercial_atelier_1798708253362.jpg"
                  alt="Executive atelier library and travertine desk"
                  containerClassName="aspect-[4/3] w-full"
                  loading="eager"
                />
                <p className="px-1 pb-0.5 pt-1.5 text-[10px] text-[#5E5E5E]">Travertine &amp; Oak</p>
              </div>
            </div>
          </div>

          {/* 3D Layered Material Perspective Stage (Tablet & Desktop Cursor-Driven Tilt & Depth) */}
          <div
            data-cursor="Tilt"
            className="relative hidden sm:block lg:col-span-8"
            style={{ perspective: 1500 }}
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative mx-auto aspect-[4/3.35] w-full max-w-[820px] sm:aspect-[16/11.5]"
            >
              {/* Layer 1: Primary Architectural Study Frame */}
              <motion.div
                style={{
                  x: mainX,
                  y: mainY,
                  z: 0
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-[10%] top-[12%] z-10 w-[80%] sm:left-[12%] sm:top-[11%] sm:w-[75%]"
              >
                <div className="classic-frame border border-[#EAEAEA] bg-white p-2 shadow-[0_32px_72px_-28px_rgba(32,32,32,0.28)] sm:p-2.5 md:p-3">
                  <EditorialImage
                    src="/src/assets/images/project_modern_villa_1798708251437.jpg"
                    alt="Contemporary luxury villa pavilion opening to courtyard pool"
                    containerClassName="aspect-[4/3] w-full"
                    loading="eager"
                    className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-1.5 pr-1 text-right text-[11px] tracking-[0.06em] text-[#777777]">
                  01 / Spatial Study
                </p>
              </motion.div>

              {/* Layer 2: Floating Top-Right Frame — Calacatta Pavilion */}
              <motion.div
                style={{
                  x: topRightX,
                  y: topRightY,
                  z: 60
                }}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-0 z-20 w-[38%] sm:top-[1%] sm:w-[33%]"
              >
                <div className="classic-frame border border-[#EAEAEA] bg-white p-1.5 shadow-[0_26px_55px_-22px_rgba(32,32,32,0.32)] sm:p-2">
                  <EditorialImage
                    src="/src/assets/images/project_sculptural_kitchen_1798708251254.jpg"
                    alt="Monolithic Calacatta marble kitchen island"
                    containerClassName="aspect-[4/3] w-full"
                    loading="eager"
                    className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                  />
                  <p className="px-1 pb-0.5 pt-2 text-[10px] tracking-[0.04em] text-[#777777] sm:text-[11px]">
                    Calacatta Pavilion
                  </p>
                </div>
              </motion.div>

              {/* Layer 3: Floating Bottom-Left Frame — Travertine & White Oak */}
              <motion.div
                style={{
                  x: bottomLeftX,
                  y: bottomLeftY,
                  z: 80
                }}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-[4%] left-0 z-30 w-[40%] sm:bottom-[5%] sm:w-[34%]"
              >
                <div className="classic-frame border border-[#EAEAEA] bg-white p-1.5 shadow-[0_28px_60px_-22px_rgba(32,32,32,0.34)] sm:p-2">
                  <EditorialImage
                    src="/src/assets/images/project_commercial_atelier_1798708253362.jpg"
                    alt="Executive atelier library and travertine desk"
                    containerClassName="aspect-[4/3] w-full"
                    loading="eager"
                    className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                  />
                  <p className="px-1 pb-0.5 pt-2 text-[10px] tracking-[0.04em] text-[#777777] sm:text-[11px]">
                    Travertine &amp; White Oak
                  </p>
                </div>
              </motion.div>

              {/* Layer 4: Floating Depth Prompt Plaque */}
              <motion.div
                style={{
                  x: plaqueX,
                  y: plaqueY,
                  z: 95
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 right-[2%] z-40 sm:right-[4%]"
              >
                <div className="border border-[#EAEAEA] bg-white/95 px-3.5 py-2.5 shadow-[0_22px_48px_-20px_rgba(32,32,32,0.22)] backdrop-blur-sm sm:px-5 sm:py-3.5">
                  <p className="font-display text-sm leading-tight text-[#202020] sm:text-lg">
                    Move cursor to explore depth
                  </p>
                  <p className="mt-0.5 text-[10px] tracking-[0.05em] text-[#947851] sm:text-[11px]">
                    Layered Material Perspective
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { SpatialIntro3D };

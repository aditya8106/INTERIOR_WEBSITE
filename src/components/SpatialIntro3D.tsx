import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage.tsx';

gsap.registerPlugin(ScrollTrigger);

const IMG_MAIN = '/src/assets/images/project_modern_villa_1798708251437.jpg';
const IMG_FRONT_LEFT = '/src/assets/images/project_commercial_atelier_1798708253362.jpg';
const IMG_TOP_RIGHT = '/src/assets/images/project_sculptural_kitchen_1798708251254.jpg';

export function SpatialIntro3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mainPlaneRef = useRef<HTMLDivElement>(null);
  const leftPlaneRef = useRef<HTMLDivElement>(null);
  const rightPlaneRef = useRef<HTMLDivElement>(null);

  // Smooth spring-driven 3D pointer tilt values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.9 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const glossX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const glossY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);
  const sheenBackground = useTransform(
    [glossX, glossY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.34), rgba(255,255,255,0) 62%)`
  );

  const leftShiftX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const leftShiftY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const rightShiftX = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const rightShiftY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  useEffect(() => {
    const section = sectionRef.current;
    const mainPlane = mainPlaneRef.current;
    const leftPlane = leftPlaneRef.current;
    const rightPlane = rightPlaneRef.current;
    if (!section || !mainPlane || !leftPlane || !rightPlane) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainPlane,
        { y: 55, z: -40 },
        {
          y: -28,
          z: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        leftPlane,
        { y: 95, rotation: -3 },
        {
          y: -55,
          rotation: 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        rightPlane,
        { y: -45, rotation: 3 },
        {
          y: 65,
          rotation: -0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FBF9F6] to-white py-14 lg:py-20"
    >
      {/* Subtle architectural perspective floor grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] opacity-[0.38]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(184,155,114,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,155,114,0.14) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
          transform: 'perspective(900px) rotateX(68deg) scale(1.6)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.18em] text-[#947851]">The Studio</p>
            <h2 className="mt-4 font-display text-[clamp(2.35rem,4.2vw,3.7rem)] font-normal leading-[1.06] text-[#202020]">
              Spaces sculpted in three dimensions of light.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.78] text-[#5E5E5E]">
              Founded in 2012, Atelier Verre approaches every interior like an architectural model
              brought to life. Move through our layered material studies—unfilled stone, pale oak,
              and luminous plaster shaped around calm human proportion.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#EAEAEA] pt-8">
              <div>
                <p className="font-display text-3xl text-[#202020] tabular-nums md:text-4xl">14+</p>
                <p className="mt-1 text-xs text-[#777777]">Years Practice</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#202020] tabular-nums md:text-4xl">120+</p>
                <p className="mt-1 text-xs text-[#777777]">Commissions</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#202020] tabular-nums md:text-4xl">3</p>
                <p className="mt-1 text-xs text-[#777777]">Global Studios</p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-7">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 border-b border-[#202020] pb-2 text-xs font-medium tracking-[0.12em] text-[#202020] transition-colors hover:border-[#B89B72] hover:text-[#B89B72]"
              >
                About Our Studio
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#explore-categories"
                className="text-xs tracking-[0.1em] text-[#777777] transition-colors hover:text-[#202020]"
              >
                Browse Design Categories
              </a>
            </div>
          </motion.div>

          {/* Interactive 3D Floating Architectural Stage */}
          <div
            ref={stageRef}
            data-cursor="Tilt"
            className="relative flex min-h-[420px] items-center justify-center sm:min-h-[540px] lg:col-span-7 lg:min-h-[600px]"
            style={{ perspective: 1800 }}
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative h-[360px] w-full max-w-[660px] sm:h-[460px] lg:h-[500px]"
            >
              {/* Soft floating ground shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 left-[8%] right-[8%] h-14 rounded-full bg-[#202020]/12 blur-2xl"
                style={{ transform: 'translateZ(-90px) rotateX(75deg)' }}
              />

              {/* Primary Center Architectural Plane */}
              <div
                ref={mainPlaneRef}
                className="absolute inset-x-[6%] top-[6%] bottom-[12%] border border-[#EAEAEA] bg-white p-2 shadow-[0_38px_80px_-28px_rgba(32,32,32,0.22)] will-change-transform"
                style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <EditorialImage
                    src={IMG_MAIN}
                    alt="Contemporary luxury villa pavilion opening to courtyard pool"
                    containerClassName="h-full w-full"
                    loading="eager"
                  />
                  {/* Interactive specular light sheen following cursor */}
                  <motion.div
                    aria-hidden="true"
                    style={{ background: sheenBackground }}
                    className="pointer-events-none absolute inset-0"
                  />
                </div>
                <div
                  className="mt-2 flex items-center justify-between px-1 text-[11px] tracking-[0.08em] text-[#777777]"
                  style={{ transform: 'translateZ(16px)' }}
                >
                  <span>Villa Solenne · Dubai</span>
                  <span className="tabular-nums">01 / Spatial Study</span>
                </div>
              </div>

              {/* Elevated Left Foreground Plane */}
              <motion.div
                ref={leftPlaneRef}
                style={{
                  x: leftShiftX,
                  y: leftShiftY,
                  translateZ: 88,
                }}
                className="absolute -bottom-2 -left-2 hidden w-[39%] border border-white bg-white p-2 shadow-[0_30px_65px_-22px_rgba(32,32,32,0.28)] sm:block lg:-left-8"
              >
                <EditorialImage
                  src={IMG_FRONT_LEFT}
                  alt="Executive atelier library and travertine desk"
                  containerClassName="aspect-[4/3] w-full"
                />
                <p className="mt-1.5 text-[10px] tracking-[0.08em] text-[#5E5E5E]">
                  Travertine & White Oak
                </p>
              </motion.div>

              {/* Elevated Right Floating Plane */}
              <motion.div
                ref={rightPlaneRef}
                style={{
                  x: rightShiftX,
                  y: rightShiftY,
                  translateZ: 120,
                }}
                className="absolute -right-2 -top-6 hidden w-[34%] border border-white bg-white p-2 shadow-[0_28px_60px_-20px_rgba(32,32,32,0.24)] sm:block lg:-right-6"
              >
                <EditorialImage
                  src={IMG_TOP_RIGHT}
                  alt="Monolithic Calacatta marble kitchen island"
                  containerClassName="aspect-[4/3] w-full"
                />
                <p className="mt-1.5 text-[10px] tracking-[0.08em] text-[#5E5E5E]">
                  Calacatta Pavilion
                </p>
              </motion.div>

              {/* Subtle 3D floating architectural caption plaque */}
              <div
                className="pointer-events-none absolute -bottom-8 right-6 hidden border border-[#EAEAEA] bg-white/95 px-5 py-3 shadow-sm backdrop-blur-sm md:block"
                style={{ transform: 'translateZ(145px)' }}
              >
                <p className="font-display text-lg text-[#202020]">Move cursor to explore depth</p>
                <p className="text-[11px] tracking-[0.08em] text-[#947851]">
                  Layered Material Perspective
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
function PageHero({
  title,
  subtitle,
  kicker,
  image,
  heightClass = "min-h-[38svh] sm:min-h-[46svh] md:min-h-[54vh]"
}) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.04, yPercent: 0 },
        {
          scale: 1.14,
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, section);
    return () => ctx.revert();
  }, []);
  return <section
    ref={sectionRef}
    className={`relative flex w-full items-end overflow-hidden bg-[#1D1B18] pt-28 text-white lg:pt-28 ${heightClass}`}
  >
      <div ref={bgRef} className="absolute inset-[-4%] h-[108%] w-[108%] will-change-transform">
        <img
    src={image}
    alt={title}
    loading="eager"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover"
  />
      </div>
      <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/34 to-black/52"
  />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 pt-12 sm:px-6 md:px-12 md:pb-12 md:pt-16 lg:px-16">
        {kicker && <motion.p
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="text-[11px] tracking-[0.18em] text-[#DEC8A8] sm:text-xs"
  >
            {kicker}
          </motion.p>}
        <motion.h1
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
    className="mt-2 max-w-3xl font-display text-[clamp(2.15rem,5vw,4.2rem)] font-normal leading-[1.04] text-white"
  >
          {title}
        </motion.h1>
        {subtitle && <motion.p
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.65, delay: 0.16 }}
    className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/85 md:mt-3 md:text-base"
  >
            {subtitle}
          </motion.p>}
      </div>
    </section>;
}
export {
  PageHero
};

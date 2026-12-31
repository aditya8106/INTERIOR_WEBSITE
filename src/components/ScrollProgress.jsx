import { motion, useScroll, useSpring } from "framer-motion";
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 1e-3
  });
  return <motion.div
    style={{ scaleX }}
    className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-[#B89B72]"
    aria-hidden="true"
  />;
}
export {
  ScrollProgress
};

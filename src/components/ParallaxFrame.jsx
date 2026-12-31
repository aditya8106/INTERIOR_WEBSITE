import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
function ParallaxFrame({
  children,
  className = "",
  distance = 36,
  mouseDepth = 0
}) {
  const containerRef = useRef(null);
  const innerRef = useRef(null);
  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: -distance, scale: 1.09 },
        {
          y: distance,
          scale: 1.09,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, container);
    return () => ctx.revert();
  }, [distance]);
  const handleMouseMove = (e) => {
    if (!mouseDepth || !innerRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(innerRef.current, {
      x: nx * -mouseDepth,
      rotateY: nx * (mouseDepth * 0.16),
      rotateX: ny * (-mouseDepth * 0.16),
      duration: 0.7,
      ease: "power2.out",
      overwrite: "auto"
    });
  };
  const handleMouseLeave = () => {
    if (!mouseDepth || !innerRef.current) return;
    gsap.to(innerRef.current, {
      x: 0,
      rotateY: 0,
      rotateX: 0,
      duration: 0.9,
      ease: "power3.out",
      overwrite: "auto"
    });
  };
  return <div
    ref={containerRef}
    onMouseMove={handleMouseMove}
    onMouseLeave={handleMouseLeave}
    className={`relative overflow-hidden ${className}`}
    style={{ perspective: mouseDepth ? 1200 : void 0 }}
  >
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>;
}
export {
  ParallaxFrame
};

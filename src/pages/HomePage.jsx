import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, MoveDown } from "lucide-react";
import { api } from "../lib/api.js";
import { usePageMeta } from "../lib/seo.js";
import { EditorialImage } from "../components/EditorialImage.jsx";
import { ParallaxFrame } from "../components/ParallaxFrame.jsx";
import { SpatialIntro3D } from "../components/SpatialIntro3D.jsx";
import { CategoryGallerySection } from "../components/CategoryGallerySection.jsx";
import { AreaStyleExplorer } from "../components/AreaStyleExplorer.jsx";
import { PackagesSection } from "../components/PackagesSection.jsx";
import { TestimonialsMarquee } from "../components/TestimonialsMarquee.jsx";
gsap.registerPlugin(ScrollTrigger);
const HERO_IMG = "/src/assets/images/hero_luxury_living_1798708250676.jpg";
const PHILOSOPHY_IMG = "/src/assets/images/project_boutique_hospitality_1798708252645.jpg";
const CTA_IMG = "/src/assets/images/project_minimal_bedroom_1798708251086.jpg";
function HomePage() {
  usePageMeta(
    "Atelier Verre \u2014 Luxury Interior Design Studio",
    "Spaces designed around you. Explore 12 design categories, 1 BHK to Villa interior packages, and bespoke turnkey architecture."
  );
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [posts, setPosts] = useState([]);
  const heroSectionRef = useRef(null);
  const heroBgRef = useRef(null);
  useEffect(() => {
    Promise.all([
      api.getProjects().catch(() => []),
      api.getServices().catch(() => []),
      api.getTestimonials().catch(() => []),
      api.getBlogPosts().catch(() => [])
    ]).then(([proj, svc, test, blog]) => {
      const featuredOnly = proj.filter((p) => p.featured);
      setProjects((featuredOnly.length > 0 ? featuredOnly : proj).slice(0, 6));
      setServices(svc.slice(0, 8));
      setTestimonials(test);
      setPosts(blog.slice(0, 3));
    });
  }, []);
  useEffect(() => {
    const hero = heroSectionRef.current;
    const bg = heroBgRef.current;
    if (!hero || !bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.03, yPercent: 0 },
        {
          scale: 1.14,
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, hero);
    return () => ctx.revert();
  }, []);
  const handleHeroMouseMove = (e) => {
    if (!heroBgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    gsap.to(heroBgRef.current, {
      x: nx * -22,
      y: ny * -14,
      duration: 1,
      ease: "power2.out",
      overwrite: "auto"
    });
  };
  return <div className="bg-white text-[#202020]">
      {
    /* Full-Screen Hero */
  }
      <section
    ref={heroSectionRef}
    onMouseMove={handleHeroMouseMove}
    className="relative flex min-h-[82svh] w-full items-end overflow-hidden bg-[#1D1B18] text-white sm:min-h-[88svh] lg:min-h-[92vh]"
  >
        <div
    ref={heroBgRef}
    className="absolute inset-[-4%] h-[108%] w-[108%] will-change-transform"
  >
          <motion.img
    initial={{ scale: 1.07, opacity: 0.75 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    src={HERO_IMG}
    alt="Sunlit double-height travertine luxury living room"
    loading="eager"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover"
  />
        </div>

        <div
    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/26 to-black/48"
    aria-hidden="true"
  />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-10 pt-28 sm:px-6 md:px-10 md:pb-16 md:pt-32 lg:px-14">
          <div className="max-w-3xl">
            <motion.p
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.15 }}
    className="text-[11px] tracking-[0.2em] text-[#DEC8A8] sm:text-xs"
  >
              Dubai · Singapore · Milan
            </motion.p>

            <motion.h1
    initial={{ opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    className="mt-2.5 font-display text-[clamp(2.45rem,6vw,5.2rem)] font-normal leading-[1.03] tracking-[-0.015em] text-white sm:mt-3"
  >
              Spaces Designed Around You.
            </motion.h1>

            <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.75, delay: 0.42 }}
    className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
  >
              <a
    href="#explore-categories"
    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-white px-6 py-3 text-xs font-medium tracking-[0.1em] text-[#202020] transition-colors hover:bg-[#B89B72] hover:text-white"
  >
                Explore Categories <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
    href="#packages"
    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/65 bg-white/10 px-6 py-3 text-xs font-medium tracking-[0.1em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#202020]"
  >
                Build Package
              </a>
            </motion.div>
          </div>

          <a
    href="#studio-intro"
    aria-label="Scroll down"
    className="mt-10 hidden items-center gap-2.5 text-[11px] tracking-[0.16em] text-white/75 hover:text-white md:inline-flex"
  >
            <span>Scroll</span>
            <MoveDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </section>

      {
    /* 3D Interactive Architectural Stage */
  }
      <SpatialIntro3D />

      {
    /* 12 Image-Only Categories Grid (Text strictly on hover; click opens dedicated multi-design page) */
  }
      <CategoryGallerySection />

      {
    /* Interactive Area Selection — 10 Animated Styles per Room Area */
  }
      <AreaStyleExplorer />

      {
    /* Heavily Animated 1 BHK / 2 BHK / Villa Packages & Add-Areas-to-Cart Section */
  }
      <PackagesSection compact />

      {
    /* Classic Framed Featured Projects Grid */
  }
      <section className="border-t border-[#EAEAEA] bg-white bg-classic-grid py-14 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-[#DEDAD1] pb-4">
            <h2 className="font-display text-3xl font-normal text-[#202020] md:text-4xl">
              Featured Projects
            </h2>
            <Link
    to="/projects"
    className="text-xs tracking-[0.1em] text-[#777777] hover:text-[#B89B72]"
  >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => <motion.article
    key={project.id}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay: idx % 3 * 0.05 }}
  >
                <Link
    to={`/projects/${project.slug}`}
    data-cursor="Explore"
    className="classic-frame group block border border-[#DEDAD1] bg-white p-1.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B72] hover:shadow-[0_18px_40px_-20px_rgba(32,32,32,0.18)]"
  >
                  <div className="overflow-hidden bg-[#F8F7F4]">
                    <EditorialImage
    src={project.cover_image}
    alt={project.title}
    containerClassName="aspect-[4/3] w-full"
    className="transition-transform duration-700 group-hover:scale-[1.07]"
  />
                  </div>
                  <div className="p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-normal text-[#202020] transition-colors group-hover:text-[#947851]">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#777777] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#947851]" />
                    </div>
                    <p className="mt-1 text-xs text-[#777777]">
                      {project.category} · {project.location}
                    </p>
                  </div>
                </Link>
              </motion.article>)}
          </div>
        </div>
      </section>

      {
    /* Uniform 4×2 Services Image Grid */
  }
      <section className="border-t border-[#EAEAEA] bg-[#F8F7F4] bg-classic-grid py-14 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-[#DEDAD1] pb-4">
            <h2 className="font-display text-3xl font-normal text-[#202020] md:text-4xl">
              Our Services
            </h2>
            <Link
    to="/services"
    className="text-xs tracking-[0.1em] text-[#777777] hover:text-[#B89B72]"
  >
              All Services →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
            {services.map((svc, idx) => <motion.article
    key={svc.id}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ y: -4 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.45, delay: idx % 4 * 0.04 }}
    className="classic-frame group flex flex-col border border-[#DEDAD1] bg-white p-1.5 transition-all duration-300 hover:border-[#B89B72] hover:shadow-[0_18px_40px_-20px_rgba(32,32,32,0.18)]"
  >
                <Link to="/services" data-cursor="View" className="block overflow-hidden bg-[#F8F7F4]">
                  <EditorialImage
    src={svc.image_url}
    alt={svc.title}
    containerClassName="aspect-[4/3] w-full"
    className="transition-transform duration-700 group-hover:scale-[1.09]"
  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4">
                  <div>
                    <span className="text-[11px] tabular-nums text-[#B89B72]">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <h3 className="mt-1 font-display text-lg font-normal leading-snug text-[#202020] transition-colors group-hover:text-[#947851] sm:text-xl">
                      {svc.title}
                    </h3>
                  </div>
                  <Link
    to={`/contact?service=${encodeURIComponent(svc.title)}`}
    className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-[#777777] transition-colors hover:text-[#B89B72] sm:mt-3"
  >
                    Enquire <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.article>)}
          </div>
        </div>
      </section>

      {
    /* Philosophy Full-Bleed Parallax */
  }
      <section className="relative overflow-hidden bg-[#1D1B18] text-white">
        <ParallaxFrame distance={40} className="min-h-[48vh] w-full">
          <img
    src={PHILOSOPHY_IMG}
    alt="Soaring travertine arches"
    loading="lazy"
    referrerPolicy="no-referrer"
    className="h-full min-h-[48vh] w-full object-cover"
  />
        </ParallaxFrame>
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25"
  />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14">
            <h2 className="max-w-2xl font-display text-[clamp(2rem,4vw,3.6rem)] font-normal leading-[1.08] text-white">
              Architecture should quiet the mind before it impresses the eye.
            </h2>
          </div>
        </div>
      </section>

      {
    /* Auto-Moving Client Reviews Queue Marquee */
  }
      <TestimonialsMarquee testimonials={testimonials} />

      {
    /* Classic Framed Journal Row */
  }
      <section className="bg-white bg-classic-grid py-14 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="mb-8 flex items-baseline justify-between border-b border-[#DEDAD1] pb-4">
            <h2 className="font-display text-3xl font-normal text-[#202020] md:text-4xl">Journal</h2>
            <Link to="/journal" className="text-xs tracking-[0.1em] text-[#777777] hover:text-[#B89B72]">
              All Essays →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {posts.map((post) => <Link
    key={post.id}
    to={`/journal/${post.slug}`}
    data-cursor="Read"
    className="classic-frame group block border border-[#DEDAD1] bg-white p-1.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B72] hover:shadow-[0_18px_40px_-20px_rgba(32,32,32,0.18)]"
  >
                <div className="overflow-hidden bg-[#F8F7F4]">
                  <EditorialImage
    src={post.cover_image}
    alt={post.title}
    containerClassName="aspect-[4/3] w-full"
    className="transition-transform duration-700 group-hover:scale-[1.06]"
  />
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] text-[#777777]">
                    {post.category} · {post.read_time}
                  </p>
                  <h3 className="mt-1 font-display text-xl leading-snug text-[#202020] transition-colors group-hover:text-[#947851]">
                    {post.title}
                  </h3>
                </div>
              </Link>)}
          </div>
        </div>
      </section>

      {
    /* Final CTA */
  }
      <section className="relative overflow-hidden bg-[#1D1B18] text-white">
        <ParallaxFrame distance={30} className="min-h-[38svh] w-full sm:min-h-[46vh]">
          <img
    src={CTA_IMG}
    alt="Minimalist ivory master bedroom"
    loading="lazy"
    referrerPolicy="no-referrer"
    className="h-full min-h-[38svh] w-full object-cover sm:min-h-[46vh]"
  />
        </ParallaxFrame>
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/48 to-black/38"
  />
        <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
          <div className="w-full max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.9rem)] font-normal leading-tight text-white">
              Let’s Create Something Extraordinary.
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
              <Link
    to="/contact"
    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-white px-7 py-3 text-xs font-medium tracking-[0.12em] text-[#202020] hover:bg-[#B89B72] hover:text-white"
  >
                Start Your Project <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
    to="/packages"
    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/65 px-7 py-3 text-xs font-medium tracking-[0.12em] text-white hover:bg-white hover:text-[#202020]"
  >
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>;
}
export {
  HomePage
};

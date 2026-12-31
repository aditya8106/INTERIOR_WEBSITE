import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveDown } from 'lucide-react';
import { api } from '../lib/api.ts';
import { usePageMeta } from '../lib/seo.ts';
import type { BlogPost, Project, Service, Testimonial } from '../types/index.ts';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { ParallaxFrame } from '../components/ParallaxFrame.tsx';
import { SpatialIntro3D } from '../components/SpatialIntro3D.tsx';
import { CategoryGallerySection } from '../components/CategoryGallerySection.tsx';
import { AreaStyleExplorer } from '../components/AreaStyleExplorer.tsx';
import { PackagesSection } from '../components/PackagesSection.tsx';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMG = '/src/assets/images/hero_luxury_living_1798708250676.jpg';
const PHILOSOPHY_IMG = '/src/assets/images/project_boutique_hospitality_1798708252645.jpg';
const CTA_IMG = '/src/assets/images/project_minimal_bedroom_1798708251086.jpg';

export function HomePage() {
  usePageMeta(
    'Atelier Verre — Luxury Interior Design Studio',
    'Spaces designed around you. Explore 12 design categories, 1 BHK to Villa interior packages, and bespoke turnkey architecture.'
  );

  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([
      api.getProjects().catch(() => []),
      api.getServices().catch(() => []),
      api.getTestimonials().catch(() => []),
      api.getBlogPosts().catch(() => []),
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.03, yPercent: 0 },
        {
          scale: 1.14,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, hero);
    return () => ctx.revert();
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroBgRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    gsap.to(heroBgRef.current, {
      x: nx * -22,
      y: ny * -14,
      duration: 1.0,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const activeService = services[activeServiceIdx] || services[0];
  const activeTestimonial = testimonials[testimonialIdx];

  return (
    <div className="bg-white text-[#202020]">
      {/* Full-Screen Hero */}
      <section
        ref={heroSectionRef}
        onMouseMove={handleHeroMouseMove}
        className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#1D1B18] text-white"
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/28 to-black/25"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 md:px-10 md:pb-16 lg:px-14">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-xs tracking-[0.2em] text-[#DEC8A8]"
            >
              Dubai · Singapore · Milan
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 font-display text-[clamp(2.8rem,6vw,5.2rem)] font-normal leading-[1.02] tracking-[-0.015em] text-white"
            >
              Spaces Designed Around You.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#explore-categories"
                className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-medium tracking-[0.1em] text-[#202020] transition-colors hover:bg-[#B89B72] hover:text-white"
              >
                Explore Categories <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 border border-white/65 bg-white/10 px-6 py-3.5 text-xs font-medium tracking-[0.1em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#202020]"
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

      {/* 3D Interactive Architectural Stage */}
      <SpatialIntro3D />

      {/* 12 Image-Only Categories Grid (Text strictly on hover; click opens dedicated multi-design page) */}
      <CategoryGallerySection />

      {/* Interactive Area Selection — 10 Animated Styles per Room Area */}
      <AreaStyleExplorer />

      {/* Heavily Animated 1 BHK / 2 BHK / Villa Packages & Add-Areas-to-Cart Section */}
      <PackagesSection compact />

      {/* Compact Featured Projects Grid */}
      <section className="border-t border-[#EAEAEA] bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-[#EAEAEA] pb-4">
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
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.05 }}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  data-cursor="Explore"
                  className="group block border border-[#EAEAEA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B72] hover:shadow-[0_18px_40px_-20px_rgba(32,32,32,0.16)]"
                >
                  <div className="overflow-hidden bg-[#F8F7F4]">
                    <EditorialImage
                      src={project.cover_image}
                      alt={project.title}
                      containerClassName="aspect-[16/10] w-full"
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
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Services Section */}
      <section className="border-t border-[#EAEAEA] bg-[#F8F7F4] py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-normal text-[#202020] md:text-4xl">
                Our Services
              </h2>
              {activeService && (
                <div className="mt-5 overflow-hidden bg-white p-1.5 border border-[#EAEAEA]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <EditorialImage
                        src={activeService.image_url}
                        alt={activeService.title}
                        containerClassName="aspect-[16/10] w-full"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>

            <div className="divide-y divide-[#E3E0D8] border-y border-[#E3E0D8] lg:col-span-7">
              {services.map((svc, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className={`text-xs tabular-nums ${isActive ? 'text-[#B89B72]' : 'text-[#777777]'}`}>
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className={`font-display text-2xl ${isActive ? 'text-[#202020]' : 'text-[#5E5E5E]'}`}>
                        {svc.title}
                      </span>
                    </div>
                    <Link
                      to="/services"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs text-[#777777] hover:text-[#947851]"
                    >
                      Details
                    </Link>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Full-Bleed Parallax */}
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

      {/* Compact Testimonials Slider */}
      {activeTestimonial && (
        <section className="border-b border-[#EAEAEA] bg-[#F8F7F4] py-14 md:py-16">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <blockquote className="font-display text-2xl italic leading-snug text-[#202020] md:text-3xl">
                  “{activeTestimonial.feedback}”
                </blockquote>
                <p className="mt-4 text-xs text-[#5E5E5E]">
                  <strong className="text-[#202020]">{activeTestimonial.client_name}</strong> ·{' '}
                  {activeTestimonial.project_type}
                </p>
              </motion.div>
            </AnimatePresence>
            {testimonials.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((p) => (p - 1 + testimonials.length) % testimonials.length)
                  }
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center border border-[#D8D4CC] hover:bg-[#202020] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs tabular-nums text-[#777777]">
                  {testimonialIdx + 1} / {testimonials.length}
                </span>
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((p) => (p + 1) % testimonials.length)}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center border border-[#D8D4CC] hover:bg-[#202020] hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Compact Journal Row */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 lg:px-14">
        <div className="mb-8 flex items-baseline justify-between border-b border-[#EAEAEA] pb-4">
          <h2 className="font-display text-3xl font-normal text-[#202020] md:text-4xl">Journal</h2>
          <Link to="/journal" className="text-xs tracking-[0.1em] text-[#777777] hover:text-[#B89B72]">
            All Essays →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/journal/${post.slug}`}
              data-cursor="Read"
              className="group block border border-[#EAEAEA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B72] hover:shadow-[0_18px_40px_-20px_rgba(32,32,32,0.16)]"
            >
              <div className="overflow-hidden bg-[#F8F7F4]">
                <EditorialImage
                  src={post.cover_image}
                  alt={post.title}
                  containerClassName="aspect-[16/10] w-full"
                  className="transition-transform duration-700 group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] text-[#777777]">
                  {post.category} · {post.read_time}
                </p>
                <h3 className="mt-1 font-display text-xl leading-snug text-[#202020] transition-colors group-hover:text-[#947851]">
                  {post.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#1D1B18] text-white">
        <ParallaxFrame distance={30} className="min-h-[46vh] w-full">
          <img
            src={CTA_IMG}
            alt="Minimalist ivory master bedroom"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full min-h-[46vh] w-full object-cover"
          />
        </ParallaxFrame>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/48 to-black/38"
        />
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-normal text-white">
              Let’s Create Something Extraordinary.
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[#202020] hover:bg-[#B89B72] hover:text-white"
              >
                Start Your Project <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 border border-white/65 px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-white hover:bg-white hover:text-[#202020]"
              >
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

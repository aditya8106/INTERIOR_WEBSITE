import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { api } from '../lib/api.ts';
import { usePageMeta } from '../lib/seo.ts';
import type { Project } from '../types/index.ts';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { PageHero } from '../components/PageHero.tsx';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  usePageMeta(
    project ? project.title : 'Project Details',
    project?.summary || 'Detailed architectural case study by Atelier Verre interior design studio.'
  );

  useEffect(() => {
    setLoading(true);
    setLightboxIdx(null);
    Promise.all([
      slug ? api.getProjectBySlug(slug).catch(() => null) : Promise.resolve(null),
      api.getProjects().catch(() => []),
    ]).then(([proj, list]) => {
      setProject(proj);
      setAllProjects(list);
      setLoading(false);
    });
  }, [slug]);

  const gallery =
    project?.images && project.images.length > 0
      ? project.images
      : project
      ? [{ id: 'cover', image_url: project.cover_image, caption: project.title, display_order: 0 }]
      : [];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % gallery.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, gallery.length]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-white pt-20 text-sm text-[#777777]">
        Loading commission…
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 pt-24 text-center">
        <h1 className="font-display text-4xl text-[#202020]">Project not found</h1>
        <p className="mt-3 text-sm text-[#5E5E5E]">
          This commission may have been archived or moved.
        </p>
        <Link
          to="/projects"
          className="mt-8 bg-[#202020] px-6 py-3.5 text-xs font-medium tracking-[0.1em] text-white hover:bg-[#B89B72]"
        >
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIdx !== -1 && allProjects.length > 1
      ? allProjects[(currentIdx + 1) % allProjects.length]
      : null;

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker={`${project.category} · ${project.location}`}
        title={project.title}
        subtitle={project.summary}
        image={project.cover_image}
        heightClass="min-h-[56vh] md:min-h-[64vh]"
      />

      {/* Project Specifications Row */}
      <section className="mx-auto max-w-[1440px] px-5 pt-8 md:px-10 lg:px-14">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#777777] transition-colors hover:text-[#202020]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
        </Link>
        <dl className="mt-6 grid grid-cols-2 gap-6 border-y border-[#EAEAEA] py-5 md:grid-cols-4">
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#777777]">Category</dt>
            <dd className="mt-1 text-sm text-[#202020]">{project.category}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#777777]">Location</dt>
            <dd className="mt-1 text-sm text-[#202020]">{project.location}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#777777]">Area</dt>
            <dd className="mt-1 text-sm tabular-nums text-[#202020]">
              {project.area_sqm || 'Bespoke Scope'}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.12em] text-[#777777]">Year</dt>
            <dd className="mt-1 text-sm tabular-nums text-[#202020]">{project.year || '2025'}</dd>
          </div>
        </dl>
      </section>

      {/* Narrative & Materiality */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-display text-3xl font-normal text-[#202020]">The Brief</h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#5E5E5E]">{project.description}</p>
            </div>
            {project.design_approach && (
              <div>
                <h2 className="font-display text-3xl font-normal text-[#202020]">
                  Architectural Approach
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#5E5E5E]">
                  {project.design_approach}
                </p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            {project.materials && project.materials.length > 0 && (
              <div className="border-t border-[#EAEAEA] pt-6">
                <h3 className="text-xs tracking-[0.14em] text-[#777777]">Material Palette</h3>
                <ul className="mt-5 space-y-3 text-sm text-[#202020]">
                  {project.materials.map((m) => (
                    <li key={m} className="border-b border-[#F0EEEA] pb-3">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Link
              to={`/contact?service=${encodeURIComponent(project.category)}`}
              className="mt-10 inline-flex w-full items-center justify-center gap-2 bg-[#202020] px-6 py-4 text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#B89B72]"
            >
              Discuss a Similar Project <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </aside>
        </div>

        {/* Gallery Grid */}
        {gallery.length > 1 && (
          <div className="mt-24">
            <h2 className="font-display text-3xl font-normal text-[#202020]">Project Gallery</h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {gallery.map((img, i) => (
                <button
                  key={img.id || i}
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  data-cursor="Zoom"
                  className="group block text-left"
                >
                  <div className="overflow-hidden bg-[#F8F7F4]">
                    <EditorialImage
                      src={img.image_url}
                      alt={img.caption || project.title}
                      containerClassName="aspect-[4/3] w-full"
                      className="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  {img.caption && (
                    <p className="mt-3 text-xs tracking-[0.02em] text-[#777777]">{img.caption}</p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Next Project Strip */}
      {nextProject && (
        <section className="border-t border-[#EAEAEA] bg-[#F8F7F4] py-20">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-12 lg:px-16">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#777777]">Next Commission</p>
              <Link
                to={`/projects/${nextProject.slug}`}
                className="mt-2 inline-block font-display text-4xl font-normal text-[#202020] transition-colors hover:text-[#947851]"
              >
                {nextProject.title}
              </Link>
              <p className="mt-1 text-xs text-[#777777]">
                {nextProject.category} · {nextProject.location}
              </p>
            </div>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 border-b border-[#202020] pb-1.5 text-xs font-medium tracking-[0.1em] text-[#202020] transition-colors hover:border-[#B89B72] hover:text-[#B89B72]"
            >
              View Project <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && gallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141414]/95 p-6 backdrop-blur-sm"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Project image lightbox"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#202020]"
            >
              <X className="h-5 w-5" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + gallery.length) % gallery.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-6 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#202020]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % gallery.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-6 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#202020]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              className="max-h-[85vh] max-w-5xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={gallery[lightboxIdx].image_url}
                alt={gallery[lightboxIdx].caption || project.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />
              {gallery[lightboxIdx].caption && (
                <p className="mt-4 text-xs tracking-[0.06em] text-white/80">
                  {gallery[lightboxIdx].caption}
                </p>
              )}
              <p className="mt-2 text-[11px] tabular-nums text-white/50">
                {lightboxIdx + 1} / {gallery.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

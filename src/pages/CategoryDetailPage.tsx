import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, LayoutGrid, Plus, Rows3, X } from 'lucide-react';
import { DESIGN_CATEGORIES } from '../data/catalog.ts';
import { api } from '../lib/api.ts';
import { useCart } from '../context/CartContext.tsx';
import { usePageMeta } from '../lib/seo.ts';
import { PageHero } from '../components/PageHero.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';

function DesignCard3D({
  title,
  image,
  areaName,
  price,
  index,
  layoutMode,
  onZoom,
  onAdd,
}: {
  title: string;
  image: string;
  areaName: string;
  price: number;
  index: number;
  layoutMode: 'editorial' | 'grid';
  onZoom: () => void;
  onAdd: () => void;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 210, damping: 24 });
  const sy = useSpring(my, { stiffness: 210, damping: 24 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  const aspect =
    layoutMode === 'editorial'
      ? index % 3 === 0
        ? 'aspect-[4/5]'
        : 'aspect-[4/3]'
      : 'aspect-[4/3]';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1100 }}
    >
      <motion.div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - rect.left) / rect.width - 0.5);
          my.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group overflow-hidden border border-[#EAEAEA] bg-white p-2 shadow-xs transition-shadow hover:shadow-[0_26px_60px_-24px_rgba(32,32,32,0.25)]"
      >
        <button
          type="button"
          onClick={onZoom}
          data-cursor="Zoom"
          className={`relative block w-full overflow-hidden bg-[#F8F7F4] ${aspect}`}
        >
          <EditorialImage
            src={image}
            alt={title}
            containerClassName="h-full w-full"
            className="transition-transform duration-700 group-hover:scale-[1.08]"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/28" />
        </button>

        <div className="mt-2.5 flex items-center justify-between gap-2 px-1 pb-1">
          <div className="min-w-0">
            <h3 className="truncate font-display text-xl text-[#202020]">{title}</h3>
            <p className="text-[11px] tabular-nums text-[#777777]">
              {areaName} · ${price.toLocaleString()}
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onAdd}
            className="inline-flex shrink-0 items-center gap-1 bg-[#202020] px-3 py-2 text-[11px] font-medium text-white transition-colors hover:bg-[#B89B72]"
          >
            <Plus className="h-3 w-3" /> Cart
          </motion.button>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem, finishTier } = useCart();
  const [layoutMode, setLayoutMode] = useState<'editorial' | 'grid'>('editorial');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [queuedItems, setQueuedItems] = useState<
    { id: string; title: string; image: string; areaName: string; price: number }[]
  >([]);

  const category = DESIGN_CATEGORIES.find((c) => c.slug === slug) || DESIGN_CATEGORIES[0];

  usePageMeta(`${category.name} Designs`, `Explore curated ${category.name} interior designs by Atelier Verre.`);

  // Queue any newly uploaded admin project images matching this category alongside defaults
  useEffect(() => {
    api
      .getProjects()
      .then((projects) => {
        const matched = projects.filter((p) => p.category === category.projectCategory);
        const extras: { id: string; title: string; image: string; areaName: string; price: number }[] = [];
        for (const p of matched) {
          const imgs = p.images && p.images.length > 0 ? p.images : [{ id: p.id, image_url: p.cover_image, caption: p.title, display_order: 0 }];
          imgs.forEach((img, idx) => {
            if (!category.designs.some((d) => d.image === img.image_url)) {
              extras.push({
                id: `queued-${p.id}-${idx}`,
                title: img.caption || p.title,
                image: img.image_url,
                areaName: category.name,
                price: 18000,
              });
            }
          });
        }
        setQueuedItems(extras);
      })
      .catch(() => setQueuedItems([]));
  }, [category]);

  const designs = [...category.designs, ...queuedItems];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % designs.length));
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i === null ? null : (i - 1 + designs.length) % designs.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, designs.length]);

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker="Design Collection"
        title={category.name}
        subtitle={`${designs.length} curated architectural designs — hover for depth, click to zoom, or add directly to your cart.`}
        image={category.coverImage}
      />

      {/* Category Switcher Strip */}
      <div className="border-b border-[#EAEAEA] bg-[#F8F7F4]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 md:px-10 lg:px-14">
          <div className="flex items-center gap-5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-[#777777] whitespace-nowrap shrink-0 hover:text-[#202020]">
              <ArrowLeft className="h-3.5 w-3.5" /> Home
            </Link>
            {DESIGN_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to={`/categories/${c.slug}`}
                className={`relative py-1 text-xs whitespace-nowrap shrink-0 transition-colors ${
                  c.slug === category.slug ? 'font-medium text-[#202020]' : 'text-[#777777] hover:text-[#202020]'
                }`}
              >
                {c.name}
                {c.slug === category.slug && (
                  <motion.span layoutId="cat-detail-bar" className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B89B72]" />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-1 border border-[#DDD8CE] bg-white p-0.5 sm:flex shrink-0">
            <button
              type="button"
              onClick={() => setLayoutMode('editorial')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] ${
                layoutMode === 'editorial' ? 'bg-[#202020] text-white' : 'text-[#5E5E5E]'
              }`}
            >
              <Rows3 className="h-3 w-3" /> Masonry
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('grid')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] ${
                layoutMode === 'grid' ? 'bg-[#202020] text-white' : 'text-[#5E5E5E]'
              }`}
            >
              <LayoutGrid className="h-3 w-3" /> Grid
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Design 3D Tilt Grid */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 lg:px-14">
        <motion.div layout className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {designs.map((design, idx) => (
              <DesignCard3D
                key={design.id}
                {...design}
                index={idx}
                layoutMode={layoutMode}
                onZoom={() => setLightboxIdx(idx)}
                onAdd={() =>
                  addItem({
                    id: design.id,
                    kind: 'design',
                    title: design.title,
                    subtitle: `${category.name} · ${finishTier}`,
                    price: design.price,
                    image: design.image,
                  })
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && designs[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-[#141414]/95 p-6 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#202020]"
            >
              <X className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + designs.length) % designs.length);
              }}
              aria-label="Previous"
              className="absolute left-6 flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#202020]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % designs.length);
              }}
              aria-label="Next"
              className="absolute right-6 flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#202020]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div onClick={(e) => e.stopPropagation()} className="max-w-5xl text-center">
              <img
                src={designs[lightboxIdx].image}
                alt={designs[lightboxIdx].title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />
              <p className="mt-4 font-display text-2xl text-white">{designs[lightboxIdx].title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

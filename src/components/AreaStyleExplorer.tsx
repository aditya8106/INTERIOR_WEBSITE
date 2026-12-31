import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { ROOM_AREAS, type AreaStyleItem } from '../data/areaStyles.ts';
import { useCart } from '../context/CartContext.tsx';

function AreaStyleCard({
  styleItem,
  areaName,
  index,
  inCart,
  onOpen,
  onAdd,
}: {
  styleItem: AreaStyleItem;
  areaName: string;
  index: number;
  inCart: boolean;
  onOpen: () => void;
  onAdd: () => void;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.035, 0.35),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1000 }}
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
        className="group relative overflow-hidden border border-[#EAEAEA] bg-white transition-shadow duration-300 hover:border-[#B89B72] hover:shadow-[0_22px_50px_-20px_rgba(32,32,32,0.22)]"
      >
        <button
          type="button"
          onClick={onOpen}
          data-cursor="View"
          aria-label={`Preview ${styleItem.styleName} ${areaName}`}
          className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F8F7F4]"
        >
          <img
            src={styleItem.image}
            alt={`${styleItem.styleName} ${areaName}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ objectPosition: styleItem.objectPosition }}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.12]"
          />

          {/* Subtle champagne hover border */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-white/0 transition-all duration-300 group-hover:border-white/60"
          />

          {/* Hover Scrim & Details */}
          <div className="pointer-events-none absolute inset-0 bg-[#1B1916]/0 transition-colors duration-300 group-hover:bg-[#1B1916]/55" />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-3 text-center text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="translate-y-2 text-[10px] tabular-nums tracking-[0.16em] text-[#DEC8A8] transition-transform duration-300 group-hover:translate-y-0">
              Style {String(index + 1).padStart(2, '0')}
            </span>
            <span className="mt-1 translate-y-2 font-display text-xl leading-tight transition-transform duration-300 group-hover:translate-y-0">
              {styleItem.styleName}
            </span>
          </div>
        </button>

        {/* Compact Card Footer */}
        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-[#202020]">{styleItem.styleName}</p>
            <p className="tabular-nums text-[11px] text-[#777777]">
              ${styleItem.price.toLocaleString()}
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onAdd}
            className={`inline-flex shrink-0 items-center gap-1 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.06em] transition-colors ${
              inCart
                ? 'bg-[#B89B72] text-white'
                : 'bg-[#202020] text-white hover:bg-[#B89B72]'
            }`}
          >
            {inCart ? (
              <>
                <Check className="h-3 w-3" /> Added
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" /> Cart
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function AreaStyleExplorer() {
  const { addItem, items, finishTier } = useCart();
  const [selectedAreaId, setSelectedAreaId] = useState(ROOM_AREAS[0].id);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activeArea = ROOM_AREAS.find((a) => a.id === selectedAreaId) || ROOM_AREAS[0];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % activeArea.styles.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + activeArea.styles.length) % activeArea.styles.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, activeArea.styles.length]);

  return (
    <section id="area-styles" className="border-t border-[#EAEAEA] bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Compact Header */}
        <div className="flex flex-col items-start justify-between gap-3 border-b border-[#EAEAEA] pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[#947851]">Choose Your Area</p>
            <h2 className="mt-1 font-display text-3xl font-normal text-[#202020] md:text-4xl">
              {activeArea.name} — 10 Curated Styles
            </h2>
          </div>
          <p className="text-xs text-[#777777]">
            Select any area below to inspect 10 animated interior directions.
          </p>
        </div>

        {/* Sleek Animated Area Selector Grid */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10">
          {ROOM_AREAS.map((area) => {
            const active = area.id === selectedAreaId;
            return (
              <motion.button
                key={area.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setSelectedAreaId(area.id);
                  setLightboxIdx(null);
                }}
                className={`relative border px-2 py-2.5 text-center text-[11px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#202020] text-white'
                    : 'border-[#EAEAEA] bg-[#F8F7F4] text-[#5E5E5E] hover:border-[#B89B72] hover:text-[#202020]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-area-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#202020]"
                  />
                )}
                <span className="relative z-10">{area.shortLabel}</span>
              </motion.button>
            );
          })}
        </div>

        {/* 10-Style Animated Grid (2 tidy rows of 5 on desktop!) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArea.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          >
            {activeArea.styles.map((styleItem, idx) => (
              <AreaStyleCard
                key={styleItem.id}
                styleItem={styleItem}
                areaName={activeArea.name}
                index={idx}
                inCart={items.some((i) => i.id === styleItem.id)}
                onOpen={() => setLightboxIdx(idx)}
                onAdd={() =>
                  addItem({
                    id: styleItem.id,
                    kind: 'design',
                    title: `${activeArea.name} — ${styleItem.styleName}`,
                    subtitle: `${finishTier} · ${styleItem.palette}`,
                    price: styleItem.price,
                    image: styleItem.image,
                  })
                }
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Style Preview Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && activeArea.styles[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-[#141414]/94 p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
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
                setLightboxIdx(
                  (lightboxIdx - 1 + activeArea.styles.length) % activeArea.styles.length
                );
              }}
              aria-label="Previous style"
              className="absolute left-6 flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#202020]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % activeArea.styles.length);
              }}
              aria-label="Next style"
              className="absolute right-6 flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#202020]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl border border-white/15 bg-white p-4 text-[#202020] md:p-5"
            >
              <img
                src={activeArea.styles[lightboxIdx].image}
                alt={activeArea.styles[lightboxIdx].styleName}
                style={{ objectPosition: activeArea.styles[lightboxIdx].objectPosition }}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-[#947851]">
                    {activeArea.name} · Style {String(lightboxIdx + 1).padStart(2, '0')} / 10
                  </p>
                  <h3 className="font-display text-3xl font-normal">
                    {activeArea.styles[lightboxIdx].styleName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5E5E5E]">
                    {activeArea.styles[lightboxIdx].subtitle} ·{' '}
                    {activeArea.styles[lightboxIdx].palette}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const st = activeArea.styles[lightboxIdx];
                    addItem({
                      id: st.id,
                      kind: 'design',
                      title: `${activeArea.name} — ${st.styleName}`,
                      subtitle: `${finishTier} · ${st.palette}`,
                      price: st.price,
                      image: st.image,
                    });
                    setLightboxIdx(null);
                  }}
                  className="bg-[#202020] px-6 py-3 text-xs font-medium tracking-[0.1em] text-white hover:bg-[#B89B72]"
                >
                  Add Style — ${activeArea.styles[lightboxIdx].price.toLocaleString()}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

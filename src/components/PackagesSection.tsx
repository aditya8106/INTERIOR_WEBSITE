import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import {
  AREA_ADDONS,
  FINISH_MULTIPLIERS,
  HOME_PACKAGES,
  type FinishTier,
} from '../data/catalog.ts';
import { useCart } from '../context/CartContext.tsx';
import { EditorialImage } from './EditorialImage.tsx';

export function PackagesSection({ compact = false }: { compact?: boolean }) {
  const { addItem, items, openCart, finishTier, setFinishTier } = useCart();
  const [activeIdx, setActiveIdx] = useState(1); // Default highlight: 2 BHK

  const activePkg = HOME_PACKAGES[activeIdx];
  const multiplier = FINISH_MULTIPLIERS[finishTier];
  const computedPkgPrice = Math.round((activePkg.basePrice * multiplier) / 100) * 100;

  // 3D pointer-reactive showcase tilt on active package card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 22 });
  const sy = useSpring(my, { stiffness: 180, damping: 22 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);

  const isPkgInCart = items.some((i) => i.id === `${activePkg.id}-${finishTier}`);

  return (
    <section
      id="packages"
      className={`border-t border-[#EAEAEA] bg-[#F8F7F4] ${compact ? 'py-12 md:py-16' : 'py-14 md:py-20'}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Compact Header Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E3E0D8] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[#947851]">Home Packages</p>
            <h2 className="mt-1 font-display text-3xl font-normal text-[#202020] md:text-4xl">
              1 BHK to Private Villa
            </h2>
          </div>

          {/* Animated Finish Tier Selector */}
          <div className="flex items-center gap-1 border border-[#DDD8CE] bg-white p-1">
            {(Object.keys(FINISH_MULTIPLIERS) as FinishTier[]).map((tier) => {
              const active = finishTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setFinishTier(tier)}
                  className={`relative px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] transition-colors ${
                    active ? 'text-white' : 'text-[#5E5E5E] hover:text-[#202020]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="finish-tier-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-[#202020]"
                    />
                  )}
                  <span className="relative z-10">{tier}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated BHK Selector Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {HOME_PACKAGES.map((pkg, idx) => {
            const active = idx === activeIdx;
            return (
              <motion.button
                key={pkg.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveIdx(idx)}
                className={`relative border px-5 py-3 text-left transition-colors ${
                  active
                    ? 'border-[#202020] bg-[#202020] text-white'
                    : 'border-[#DDD8CE] bg-white text-[#202020] hover:border-[#B89B72]'
                }`}
              >
                <span className="block font-display text-xl leading-none">{pkg.code}</span>
                <span className={`mt-1 block text-[10px] tabular-nums ${active ? 'text-[#DEC8A8]' : 'text-[#777777]'}`}>
                  {pkg.areaRange}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Heavily Animated 3D Active Package Card */}
        <div className="mt-8" style={{ perspective: 1400 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePkg.id}-${finishTier}`}
              initial={{ opacity: 0, rotateX: 12, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, rotateX: -10, y: -18, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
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
              className="grid grid-cols-1 overflow-hidden border border-[#E3E0D8] bg-white shadow-[0_24px_60px_-30px_rgba(32,32,32,0.18)] lg:grid-cols-12"
            >
              <div className="relative overflow-hidden lg:col-span-6">
                <EditorialImage
                  src={activePkg.image}
                  alt={activePkg.name}
                  containerClassName="aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-[340px]"
                  className="transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute left-5 top-5 bg-white/92 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#202020] backdrop-blur-sm">
                  {activePkg.code} · {activePkg.timeline}
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-4xl font-normal text-[#202020]">
                      {activePkg.name}
                    </h3>
                    <motion.p
                      key={computedPkgPrice}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-display text-3xl tabular-nums text-[#947851] md:text-4xl"
                    >
                      ${computedPkgPrice.toLocaleString()}
                    </motion.p>
                  </div>

                  <p className="mt-2 text-xs text-[#777777]">
                    {activePkg.areaRange} · {finishTier} Finish · {activePkg.timeline} Delivery
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[#EAEAEA] pt-5 text-xs text-[#202020]">
                    {activePkg.includedAreas.map((area) => (
                      <span key={area} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-[#B89B72]" aria-hidden="true" />
                        {area}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] text-[#5E5E5E]">
                    {activePkg.highlights.map((h) => (
                      <span key={h}>✓ {h}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() =>
                      addItem({
                        id: `${activePkg.id}-${finishTier}`,
                        kind: 'package',
                        title: `${activePkg.code} — ${activePkg.name}`,
                        subtitle: `${finishTier} Finish · ${activePkg.areaRange}`,
                        price: computedPkgPrice,
                        image: activePkg.image,
                      })
                    }
                    className="inline-flex items-center gap-2 bg-[#202020] px-6 py-3.5 text-xs font-medium tracking-[0.1em] text-white transition-colors hover:bg-[#B89B72]"
                  >
                    {isPkgInCart ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Added to Cart
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" /> Add {activePkg.code} Package
                      </>
                    )}
                  </motion.button>
                  <button
                    type="button"
                    onClick={openCart}
                    className="inline-flex items-center gap-2 border border-[#D8D4CC] px-5 py-3.5 text-xs font-medium tracking-[0.08em] text-[#202020] transition-colors hover:border-[#202020]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> View Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Add Individual Areas to Cart */}
        <div className="mt-10">
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="font-display text-2xl font-normal text-[#202020]">
              Add Individual Areas
            </h3>
            <span className="text-[11px] text-[#777777]">
              Mix rooms freely into your estimate cart
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {AREA_ADDONS.map((area, idx) => {
              const adjusted = Math.round((area.price * multiplier) / 100) * 100;
              const inCart = items.find((i) => i.id === `${area.id}-${finishTier}`);
              return (
                <motion.button
                  key={area.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    addItem({
                      id: `${area.id}-${finishTier}`,
                      kind: 'area',
                      title: area.name,
                      subtitle: `${finishTier} · ${area.note}`,
                      price: adjusted,
                      image: area.image,
                    })
                  }
                  className={`group flex flex-col overflow-hidden border bg-white text-left transition-colors ${
                    inCart ? 'border-[#B89B72]' : 'border-[#EAEAEA] hover:border-[#202020]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F7F4]">
                    <EditorialImage
                      src={area.image}
                      alt={area.name}
                      containerClassName="h-full w-full"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    {inCart && (
                      <span className="absolute right-2 top-2 bg-[#202020] px-1.5 py-0.5 text-[10px] tabular-nums text-white">
                        ×{inCart.quantity}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3">
                    <span className="text-xs font-medium text-[#202020]">{area.name}</span>
                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="tabular-nums text-[#777777]">
                        ${adjusted.toLocaleString()}
                      </span>
                      <span className="text-[#947851] transition-transform group-hover:scale-110">
                        {inCart ? '+1' : '+ Add'}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

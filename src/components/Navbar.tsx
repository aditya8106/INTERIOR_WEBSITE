import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.tsx';

// Concise, balanced navigation links so the top bar never looks overly long
const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Areas', to: '/styles' },
  { label: 'Projects', to: '/projects' },
  { label: 'Packages', to: '/packages' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { totalCount, openCart, lastAddedId } = useCart();
  const [scrolled, setScrolled] = useState(false);

  const hasHeroTop = !pathname.startsWith('/admin');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = !hasHeroTop || scrolled;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-[#EAEAEA] bg-white/95 text-[#202020] backdrop-blur-md'
          : 'bg-gradient-to-b from-black/50 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:h-[70px] md:px-10 lg:px-14">
        {/* Compact Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 md:text-2xl"
        >
          Atelier Verre
        </Link>

        {/* Compact Centered Floating Navigation Bar (no hamburger lines, never overly long) */}
        <nav
          aria-label="Primary navigation"
          className={`flex max-w-full items-center gap-1 overflow-x-auto px-1.5 py-1 transition-all duration-300 md:gap-1.5 ${
            solid
              ? 'border border-[#EAEAEA] bg-[#F8F7F4]/90'
              : 'border border-white/25 bg-black/20 backdrop-blur-md'
          }`}
          style={{ scrollbarWidth: 'none' }}
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-2.5 py-1.5 text-[11px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors md:px-3 md:text-[12px] ${
                  solid
                    ? active
                      ? 'font-medium text-white'
                      : 'text-[#5E5E5E] hover:text-[#202020]'
                    : active
                    ? 'font-medium text-[#202020]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 ${solid ? 'bg-[#202020]' : 'bg-white'}`}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Compact Persistent Cart Button */}
        <motion.button
          type="button"
          onClick={openCart}
          animate={lastAddedId ? { scale: [1, 1.14, 1] } : { scale: 1 }}
          transition={{ duration: 0.3 }}
          aria-label={`Open cart (${totalCount})`}
          className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors md:px-4 ${
            solid
              ? 'bg-[#202020] text-white hover:bg-[#B89B72]'
              : 'border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#202020]'
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span className="tabular-nums">{totalCount}</span>
        </motion.button>
      </div>
    </header>
  );
}

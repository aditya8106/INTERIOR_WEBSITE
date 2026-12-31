import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Areas", to: "/styles" },
  { label: "Projects", to: "/projects" },
  { label: "Packages", to: "/packages" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" }
];

function Navbar() {
  const { pathname } = useLocation();
  const { totalCount, openCart, lastAddedId } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const mobileNavRef = useRef(null);
  const hasHeroTop = !pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the active route smoothly centered inside the mobile navigation strip
  useEffect(() => {
    const container = mobileNavRef.current;
    if (!container) return;
    const activeEl = container.querySelector('[data-active="true"]');
    if (activeEl && typeof activeEl.scrollIntoView === "function") {
      activeEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [pathname]);

  const solid = !hasHeroTop || scrolled;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-[#EAEAEA] bg-white/96 text-[#202020] shadow-[0_6px_30px_-20px_rgba(32,32,32,0.18)] backdrop-blur-md"
          : "border-b border-white/18 bg-gradient-to-b from-black/72 via-black/36 to-transparent text-white backdrop-blur-[2px]"
      }`}
    >
      {/* Desktop Single-Row Luxury Masthead / Mobile Compact Top Bar */}
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 md:h-[78px] md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-14">
        {/* Left: Brand Lockup */}
        <div className="flex items-center justify-start">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap sm:gap-3">
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rotate-45 border transition-colors duration-300 ${
                solid
                  ? "border-[#B89B72] group-hover:bg-[#B89B72]"
                  : "border-[#DEC8A8] group-hover:bg-[#DEC8A8]"
              }`}
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[1.35rem] font-medium tracking-[0.06em] sm:text-[1.45rem] md:text-[1.6rem]">
                Atelier Verre
              </span>
              <span
                className={`mt-0.5 hidden text-[9px] uppercase tracking-[0.26em] sm:block ${
                  solid ? "text-[#777777]" : "text-white/70"
                }`}
              >
                Interior Architecture
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Pure Borderless Editorial Menu (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`group relative shrink-0 whitespace-nowrap py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  solid
                    ? active
                      ? "font-medium text-[#202020]"
                      : "text-[#5E5E5E] hover:text-[#202020]"
                    : active
                    ? "font-medium text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <span>{link.label}</span>
                {active ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                      solid ? "bg-[#B89B72]" : "bg-[#DEC8A8]"
                    }`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[1px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                      solid ? "bg-[#202020]/35" : "bg-white/55"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Enquire CTA + Cart Button */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3 md:gap-4">
          <Link
            to="/contact"
            className={`hidden items-center gap-1 whitespace-nowrap border-b pb-0.5 text-[11px] uppercase tracking-[0.14em] transition-colors xl:inline-flex ${
              solid
                ? "border-[#202020]/40 text-[#202020] hover:border-[#B89B72] hover:text-[#947851]"
                : "border-white/50 text-white/95 hover:border-[#DEC8A8] hover:text-[#DEC8A8]"
            }`}
          >
            Enquire <ArrowUpRight className="h-3 w-3" />
          </Link>

          <motion.button
            type="button"
            onClick={openCart}
            animate={lastAddedId ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.28 }}
            aria-label={`Open cart (${totalCount})`}
            className={`inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-300 sm:px-3.5 md:px-4 md:py-2.5 ${
              solid
                ? "bg-[#202020] text-white hover:bg-[#B89B72]"
                : "border border-white/55 bg-white/12 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#202020]"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`inline-flex h-4 min-w-[16px] items-center justify-center px-1 text-[10px] tabular-nums ${
                solid ? "bg-white/18 text-white" : "bg-[#DEC8A8] text-[#202020]"
              }`}
            >
              {totalCount}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Always-Open Touch-Friendly Navigation Strip (Mobile & Tablet — Zero Hamburger Lines) */}
      <div
        className={`relative border-t lg:hidden ${
          solid ? "border-[#EAEAEA] bg-[#FAF9F6]/96" : "border-white/15 bg-black/32 backdrop-blur-md"
        }`}
      >
        <nav
          ref={mobileNavRef}
          aria-label="Mobile navigation"
          className="no-scrollbar flex items-center justify-start gap-5 overflow-x-auto scroll-smooth px-4 sm:justify-center sm:px-6"
        >
          {NAV_LINKS.map((link) => {
            const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                data-active={active ? "true" : "false"}
                className={`relative flex min-h-[42px] shrink-0 items-center whitespace-nowrap text-[11px] uppercase tracking-[0.13em] transition-colors ${
                  solid
                    ? active
                      ? "font-medium text-[#202020]"
                      : "text-[#5E5E5E] active:text-[#202020]"
                    : active
                    ? "font-medium text-white"
                    : "text-white/82 active:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] ${
                      solid ? "bg-[#B89B72]" : "bg-[#DEC8A8]"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>
        {/* Subtle right-edge scroll hint on narrow phones */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-7 sm:hidden ${
            solid
              ? "bg-gradient-to-l from-[#FAF9F6] to-transparent"
              : "bg-gradient-to-l from-black/40 to-transparent"
          }`}
        />
      </div>
    </header>
  );
}

export { Navbar };

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
function Footer() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return <footer className="border-t border-[#EAEAEA] bg-[#F8F7F4] text-[#202020]">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-6 md:px-12 md:py-20 lg:px-16 lg:py-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Studio summary */}
          <div className="col-span-2 lg:col-span-4">
            <Link
    to="/"
    className="font-display text-3xl font-medium tracking-[0.05em] text-[#202020]"
  >
              Atelier Verre
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5E5E5E] md:mt-5">
              An international luxury interior design studio creating serene residential
              sanctuaries, private villas, and refined commercial architecture across Dubai,
              Singapore, and Milan.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs tracking-[0.05em] text-[#5E5E5E] md:mt-7 md:gap-6">
              <a
    href="https://instagram.com"
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-1 transition-colors hover:text-[#B89B72]"
  >
                Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
    href="https://pinterest.com"
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-1 transition-colors hover:text-[#B89B72]"
  >
                Pinterest <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
    href="https://linkedin.com"
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-1 transition-colors hover:text-[#B89B72]"
  >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.12em] text-[#777777]">Studio</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#202020] md:mt-5 md:space-y-3">
              <li>
                <Link to="/" className="transition-colors hover:text-[#B89B72]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#B89B72]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition-colors hover:text-[#B89B72]">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/journal" className="transition-colors hover:text-[#B89B72]">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#B89B72]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.12em] text-[#777777]">Disciplines</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#202020] md:mt-5 md:space-y-3">
              <li>
                <Link to="/services" className="transition-colors hover:text-[#B89B72]">
                  Residential Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#B89B72]">
                  Commercial &amp; Hospitality
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#B89B72]">
                  Space Planning &amp; 3D
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#B89B72]">
                  Turnkey Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#B89B72]">
                  Lighting &amp; Furniture
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.12em] text-[#777777]">Private Enquiries</h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#202020] md:mt-5 md:space-y-3">
              <p>
                <a
    href="mailto:studio@atelierverre.com"
    className="transition-colors hover:text-[#B89B72]"
  >
                  studio@atelierverre.com
                </a>
              </p>
              <p className="tabular-nums text-[#5E5E5E]">+971 4 512 8840</p>
              <p className="pt-1 text-xs leading-relaxed text-[#5E5E5E] md:pt-2">
                Gate Village 04, Level 3, DIFC, Dubai
                <br />
                28 Nassim Road, Singapore · Via Solferino 18, Milan
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E3E0D8] pt-6 text-xs text-[#777777] sm:flex-row sm:items-center md:mt-16 md:gap-4 md:pt-8">
          <p className="tabular-nums">© {year} Atelier Verre Interior Architecture. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="transition-colors hover:text-[#202020]">
              Private Consultations
            </Link>
            <Link to="/admin" className="transition-colors hover:text-[#202020]">
              Studio Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>;
}
export {
  Footer
};

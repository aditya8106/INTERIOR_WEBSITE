import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../lib/seo.js";
import { PageHero } from "../components/PageHero.jsx";
import { EditorialImage } from "../components/EditorialImage.jsx";
import { STUDIO_MEDIA } from "../data/catalog.js";
const TEAM = [
  { name: "Camille Moreau", role: "Founder & Creative Director", studio: "Dubai & Paris" },
  { name: "Lorenzo Ferraro", role: "Principal Architect", studio: "Milan" },
  { name: "Hannah Lim", role: "Director of Turnkey Delivery", studio: "Singapore" }
];
const OFFICES = [
  { city: "Dubai", address: "Gate Village 04, DIFC", phone: "+971 4 512 8840", email: "dubai@atelierverre.com", image: STUDIO_MEDIA.living },
  { city: "Singapore", address: "28 Nassim Road, Studio 2", phone: "+65 6814 2905", email: "singapore@atelierverre.com", image: STUDIO_MEDIA.atelier },
  { city: "Milan", address: "Via Solferino 18, Brera", phone: "+39 02 8941 6320", email: "milan@atelierverre.com", image: STUDIO_MEDIA.hospitality }
];
function AboutPage() {
  usePageMeta("About Us", "The story, design philosophy, leadership team, and global studios behind Atelier Verre.");
  return <div className="bg-white text-[#202020]">
      <PageHero
    kicker="About Atelier Verre"
    title="Calm Architecture, Built to Endure."
    subtitle="Independent interior architecture across Dubai, Singapore, and Milan since 2012."
    image={STUDIO_MEDIA.villa}
  />

      <section className="bg-classic-grid py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
    { value: "14+", label: "Years Practice" },
    { value: "120+", label: "Commissions" },
    { value: "18", label: "Awards" },
    { value: "38", label: "Architects" }
  ].map((stat) => <div
    key={stat.label}
    className="classic-frame border border-[#DEDAD1] bg-[#F8F7F4] p-6 transition-colors duration-300 hover:border-[#B89B72]"
  >
              <p className="font-display text-4xl font-normal tabular-nums text-[#202020]">{stat.value}</p>
              <p className="mt-1 text-xs text-[#777777]">{stat.label}</p>
            </div>)}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TEAM.map((m, idx) => <motion.div
    key={m.name}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ y: -3 }}
    viewport={{ once: true }}
    transition={{ delay: idx * 0.06 }}
    className="classic-frame border border-[#DEDAD1] bg-white p-6 transition-colors duration-300 hover:border-[#B89B72]"
  >
              <p className="text-[11px] tracking-[0.14em] text-[#947851]">{m.studio}</p>
              <h2 className="mt-1.5 font-display text-2xl font-normal text-[#202020]">{m.name}</h2>
              <p className="mt-1 text-xs text-[#777777]">{m.role}</p>
            </motion.div>)}
        </div>
        </div>
      </section>

      <section className="border-t border-[#EAEAEA] bg-[#F8F7F4] bg-classic-grid py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="mb-8 flex items-end justify-between border-b border-[#E3E0D8] pb-4">
            <h2 className="font-display text-3xl font-normal">Global Studios</h2>
            <Link
    to="/contact"
    className="inline-flex items-center gap-2 bg-[#202020] px-5 py-2.5 text-xs tracking-[0.1em] text-white transition-colors hover:bg-[#B89B72]"
  >
              Book Visit <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {OFFICES.map((o) => <div
    key={o.city}
    className="classic-frame group border border-[#DEDAD1] bg-white p-1.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B72] hover:shadow-[0_18px_40px_-20px_rgba(32,32,32,0.18)]"
  >
                <div className="overflow-hidden bg-[#F8F7F4]">
                  <EditorialImage
    src={o.image}
    alt={`${o.city} studio`}
    containerClassName="aspect-[4/3] w-full"
    className="transition-transform duration-700 group-hover:scale-[1.08]"
  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl transition-colors group-hover:text-[#947851]">
                    {o.city}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5E5E5E]">{o.address}</p>
                  <p className="mt-1 text-xs tabular-nums text-[#777777]">{o.phone}</p>
                  <p className="mt-0.5 text-xs text-[#947851]">{o.email}</p>
                </div>
              </div>)}
          </div>
        </div>
      </section>
    </div>;
}
export {
  AboutPage
};

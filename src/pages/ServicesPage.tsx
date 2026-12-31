import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { api } from '../lib/api.ts';
import { usePageMeta } from '../lib/seo.ts';
import type { Service } from '../types/index.ts';
import { PageHero } from '../components/PageHero.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { STUDIO_MEDIA } from '../data/catalog.ts';

export function ServicesPage() {
  usePageMeta('Services', 'Complete interior architecture, space planning, 3D studies, furniture curation, renovation, and turnkey delivery.');

  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    api.getServices().then(setServices).catch(() => setServices([]));
  }, []);

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker="Disciplines"
        title="Interior Design Services"
        subtitle="End-to-end architectural planning, visualization, custom furniture, and turnkey execution."
        image={STUDIO_MEDIA.atelier}
      />

      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 lg:px-14 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.05 }}
              className="group flex flex-col border border-[#EAEAEA] bg-white"
            >
              <div className="overflow-hidden bg-[#F8F7F4]">
                <EditorialImage
                  src={service.image_url}
                  alt={service.title}
                  containerClassName="aspect-[4/3] w-full"
                  className="transition-transform duration-700 group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] tabular-nums text-[#B89B72]">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-normal text-[#202020]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#5E5E5E]">
                    {service.short_description}
                  </p>
                </div>
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#202020] hover:text-[#B89B72]"
                >
                  Enquire <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

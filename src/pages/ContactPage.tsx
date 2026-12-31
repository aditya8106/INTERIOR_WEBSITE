import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { api } from '../lib/api.ts';
import { usePageMeta } from '../lib/seo.ts';
import { PageHero } from '../components/PageHero.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { STUDIO_MEDIA } from '../data/catalog.ts';

const SERVICE_OPTIONS = [
  'Residential Interior Design',
  'Commercial Interior Design',
  'Space Planning',
  '3D Visualization',
  'Furniture Selection',
  'Renovation and Remodeling',
  'Turnkey Interior Solutions',
  'Lighting Design',
];

const BUDGET_OPTIONS = [
  '$25k – $50k',
  '$50k – $100k',
  '$100k – $250k',
  '$250k – $500k',
  '$500k+',
];

const STUDIOS = [
  {
    city: 'Dubai',
    role: 'Flagship Studio',
    address: 'Gate Village 04, DIFC, Dubai',
    phone: '+971 4 512 8840',
    email: 'dubai@atelierverre.com',
    hours: 'Mon – Sat · 09:30 – 19:00',
    image: STUDIO_MEDIA.living,
  },
  {
    city: 'Singapore',
    role: 'Asia-Pacific Practice',
    address: '28 Nassim Road, Studio 2, Singapore',
    phone: '+65 6814 2905',
    email: 'singapore@atelierverre.com',
    hours: 'Mon – Fri · 09:30 – 18:30',
    image: STUDIO_MEDIA.atelier,
  },
  {
    city: 'Milan',
    role: 'European Atelier',
    address: 'Via Solferino 18, Brera, Milan',
    phone: '+39 02 8941 6320',
    email: 'milan@atelierverre.com',
    hours: 'Tue – Sat · 10:00 – 19:00',
    image: STUDIO_MEDIA.hospitality,
  },
];

export function ContactPage() {
  usePageMeta('Contact', 'Begin your interior architecture commission or schedule a private consultation.');

  const [params] = useSearchParams();
  const [form, setForm] = useState({
    client_name: '',
    email: '',
    phone: '',
    service_type: params.get('service') || SERVICE_OPTIONS[0],
    project_budget: BUDGET_OPTIONS[1],
    project_location: '',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);
    try {
      const res = await api.submitEnquiry(form);
      setSuccessMsg(res.message);
      setForm({
        client_name: '',
        email: '',
        phone: '',
        service_type: SERVICE_OPTIONS[0],
        project_budget: BUDGET_OPTIONS[1],
        project_location: '',
        message: '',
        website: '',
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker="Private Consultations"
        title="Begin a Conversation"
        subtitle="Dubai · Singapore · Milan — replying personally within one business day."
        image={STUDIO_MEDIA.hospitality}
      />

      {/* Global Studios 3-Column Grid */}
      <section className="mx-auto max-w-[1440px] px-5 pt-12 md:px-10 lg:px-14 lg:pt-14">
        <div className="mb-6 flex items-baseline justify-between border-b border-[#EAEAEA] pb-4">
          <h2 className="font-display text-3xl font-normal text-[#202020]">Global Studios</h2>
          <p className="text-xs text-[#777777]">By private appointment or walk-in</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STUDIOS.map((studio, idx) => (
            <motion.article
              key={studio.city}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group overflow-hidden border border-[#EAEAEA] bg-white transition-all duration-300 hover:border-[#B89B72] hover:shadow-[0_20px_45px_-22px_rgba(32,32,32,0.18)]"
            >
              <div className="overflow-hidden bg-[#F8F7F4]">
                <EditorialImage
                  src={studio.image}
                  alt={`${studio.city} studio`}
                  containerClassName="aspect-[16/10] w-full"
                  className="transition-transform duration-700 group-hover:scale-[1.08]"
                />
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-normal text-[#202020] transition-colors group-hover:text-[#947851]">
                    {studio.city}
                  </h3>
                  <span className="text-[11px] text-[#947851]">{studio.role}</span>
                </div>
                <div className="mt-3 space-y-1.5 border-t border-[#EAEAEA] pt-3 text-xs text-[#5E5E5E]">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89B72]" />
                    <span>{studio.address}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#B89B72]" />
                    <span>{studio.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#B89B72]" />
                    <span>{studio.email}</span>
                  </p>
                  <p className="flex items-center gap-2 text-[#777777]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#B89B72]" />
                    <span>{studio.hours}</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Consultation Info + Enquiry Form Grid */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 lg:px-14 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Structured Left Info Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <div className="border border-[#EAEAEA] bg-[#F8F7F4] p-6 transition-colors duration-300 hover:border-[#B89B72]">
              <p className="text-[11px] tracking-[0.14em] text-[#947851]">Direct Desk</p>
              <p className="mt-2 font-display text-2xl text-[#202020]">studio@atelierverre.com</p>
              <p className="mt-1 text-xs tabular-nums text-[#5E5E5E]">+971 4 512 8840</p>
            </div>
            <div className="border border-[#EAEAEA] bg-white p-6 transition-colors duration-300 hover:border-[#B89B72]">
              <p className="text-[11px] tracking-[0.14em] text-[#947851]">Response Window</p>
              <p className="mt-2 font-display text-2xl text-[#202020]">Within 24 Hours</p>
              <p className="mt-1 text-xs text-[#5E5E5E]">
                Every enquiry is reviewed personally by a senior design director.
              </p>
            </div>
            <div className="border border-[#EAEAEA] bg-white p-6 transition-colors duration-300 hover:border-[#B89B72] sm:col-span-2 lg:col-span-1">
              <p className="text-[11px] tracking-[0.14em] text-[#947851]">What to Prepare</p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#5E5E5E]">
                <li>· Approximate floor area or property type</li>
                <li>· Preferred style references or saved cart items</li>
                <li>· Target handover timeline</li>
              </ul>
            </div>
          </div>

          {/* Enquiry Form Panel */}
          <div className="border border-[#EAEAEA] bg-[#F8F7F4] p-6 md:p-9 lg:col-span-8">
            <div className="border-b border-[#E3E0D8] pb-4">
              <p className="text-[11px] tracking-[0.16em] text-[#947851]">Start a Commission</p>
              <h2 className="mt-1 font-display text-3xl font-normal text-[#202020]">
                Project Enquiry
              </h2>
            </div>

            {successMsg && (
              <div className="mt-5 flex items-start gap-2 border border-[#C9C1B2] bg-white p-4 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#947851]" />
                <span>{successMsg}</span>
              </div>
            )}
            {errorMsg && (
              <div className="mt-5 border border-[#B45448]/40 bg-[#FDF5F4] p-3 text-sm text-[#7D2E24]">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block border border-[#E3E0D8] bg-white px-4 py-2.5 transition-colors focus-within:border-[#B89B72]">
                  <span className="text-[10px] tracking-[0.12em] text-[#777777]">Full Name *</span>
                  <input
                    required
                    placeholder="Your name"
                    value={form.client_name}
                    onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                    className="mt-1 w-full bg-transparent text-sm text-[#202020] focus:outline-none"
                  />
                </label>

                <label className="block border border-[#E3E0D8] bg-white px-4 py-2.5 transition-colors focus-within:border-[#B89B72]">
                  <span className="text-[10px] tracking-[0.12em] text-[#777777]">Email Address *</span>
                  <input
                    required
                    type="email"
                    placeholder="you@domain.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1 w-full bg-transparent text-sm text-[#202020] focus:outline-none"
                  />
                </label>

                <label className="block border border-[#E3E0D8] bg-white px-4 py-2.5 transition-colors focus-within:border-[#B89B72]">
                  <span className="text-[10px] tracking-[0.12em] text-[#777777]">Phone Number *</span>
                  <input
                    required
                    type="tel"
                    placeholder="+971 50 000 0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1 w-full bg-transparent text-sm text-[#202020] focus:outline-none"
                  />
                </label>

                <label className="block border border-[#E3E0D8] bg-white px-4 py-2.5 transition-colors focus-within:border-[#B89B72]">
                  <span className="text-[10px] tracking-[0.12em] text-[#777777]">Location</span>
                  <input
                    placeholder="City or neighbourhood"
                    value={form.project_location}
                    onChange={(e) => setForm({ ...form, project_location: e.target.value })}
                    className="mt-1 w-full bg-transparent text-sm text-[#202020] focus:outline-none"
                  />
                </label>

                <label className="block border border-[#E3E0D8] bg-white px-4 py-2.5 transition-colors focus-within:border-[#B89B72]">
                  <span className="text-[10px] tracking-[0.12em] text-[#777777]">Service</span>
                  <select
                    value={form.service_type}
                    onChange={(e) => setForm({ ...form, service_type: e.target.value })}
                    className="mt-1 w-full bg-transparent text-sm text-[#202020] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>

                <label className="block border border-[#E3E0D8] bg-white px-4 py-2.5 transition-colors focus-within:border-[#B89B72]">
                  <span className="text-[10px] tracking-[0.12em] text-[#777777]">Estimated Budget</span>
                  <select
                    value={form.project_budget}
                    onChange={(e) => setForm({ ...form, project_budget: e.target.value })}
                    className="mt-1 w-full bg-transparent text-sm text-[#202020] focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block border border-[#E3E0D8] bg-white px-4 py-3 transition-colors focus-within:border-[#B89B72]">
                <span className="text-[10px] tracking-[0.12em] text-[#777777]">Project Overview *</span>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your property, rooms, and desired aesthetic…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1 w-full resize-none bg-transparent text-sm text-[#202020] focus:outline-none"
                />
              </label>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                disabled={submitting}
                className="inline-flex items-center gap-2 bg-[#202020] px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-white transition-colors hover:bg-[#B89B72] disabled:opacity-60"
              >
                {submitting ? 'Sending…' : 'Send Enquiry'} <ArrowRight className="h-3.5 w-3.5" />
              </motion.button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

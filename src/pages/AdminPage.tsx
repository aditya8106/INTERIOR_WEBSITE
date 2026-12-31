import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Database,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { api } from '../lib/api.ts';
import { usePageMeta } from '../lib/seo.ts';
import {
  BLOG_CATEGORIES,
  PROJECT_CATEGORIES,
  type AuthStatus,
  type BlogCategory,
  type BlogPost,
  type Enquiry,
  type EnquiryStatus,
  type Project,
  type ProjectCategory,
  type Service,
  type Testimonial,
} from '../types/index.ts';

type AdminTab = 'overview' | 'projects' | 'services' | 'testimonials' | 'journal' | 'enquiries' | 'database';

const DEFAULT_IMAGES = [
  { label: 'Travertine Salon', url: '/src/assets/images/hero_luxury_living_1798708250676.jpg' },
  { label: 'Coastal Villa', url: '/src/assets/images/project_modern_villa_1798708251437.jpg' },
  { label: 'Minimal Bedroom', url: '/src/assets/images/project_minimal_bedroom_1798708251086.jpg' },
  { label: 'Calacatta Kitchen', url: '/src/assets/images/project_sculptural_kitchen_1798708251254.jpg' },
  { label: 'Boutique Hospitality', url: '/src/assets/images/project_boutique_hospitality_1798708252645.jpg' },
  { label: 'Executive Atelier', url: '/src/assets/images/project_commercial_atelier_1798708253362.jpg' },
];

export function AdminPage() {
  usePageMeta('Studio Portal', 'Protected Atelier Verre content and enquiry management dashboard.');

  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  // Bearer token held strictly in memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<{ email: string; name: string; role: string } | null>(null);

  const [email, setEmail] = useState('admin@atelierverre.com');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Project Editor Modal State
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [galleryInput, setGalleryInput] = useState('');

  // Service Editor State
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);

  // Testimonial Editor State
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);

  // Blog Editor State
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    api
      .getAuthStatus()
      .then((status) => {
        setAuthStatus(status);
        if (status.adminEmailHint) setEmail(status.adminEmailHint);
      })
      .catch(() => {
        setAuthError('Unable to reach the backend server.');
      });
  }, []);

  const loadAllData = useCallback(async (authToken: string) => {
    const [p, s, t, b, e] = await Promise.all([
      api.getAdminProjects(authToken),
      api.getAdminServices(authToken),
      api.getAdminTestimonials(authToken),
      api.getAdminBlog(authToken),
      api.getEnquiries(authToken),
    ]);
    setProjects(p);
    setServices(s);
    setTestimonials(t);
    setPosts(b);
    setEnquiries(e);
  }, []);

  useEffect(() => {
    if (token) {
      loadAllData(token).catch((err) => {
        setAuthError(err instanceof Error ? err.message : 'Unable to load dashboard records.');
      });
    }
  }, [token, loadAllData]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const res = authStatus?.requiresSetup
        ? await api.setupAdmin(email, password)
        : await api.loginAdmin(email, password);
      setToken(res.token);
      setAdminUser(res.admin);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await api.logoutAdmin(token).catch(() => undefined);
    setToken(null);
    setAdminUser(null);
  };

  const handleImageFileUpload = async (
    file: File,
    onSuccess: (uploadedUrl: string) => void
  ) => {
    if (!token) return;
    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      const res = await api.uploadMedia(dataUrl, file.name, token);
      onSuccess(res.url);
      notify('Image uploaded successfully.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  // --- Save Handlers ---
  const saveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !editingProject) return;
    try {
      const parsedMaterials =
        typeof editingProject.materials === 'string'
          ? (editingProject.materials as unknown as string)
              .split(',')
              .map((m) => m.trim())
              .filter(Boolean)
          : editingProject.materials || [];

      const payload: Partial<Project> = {
        ...editingProject,
        materials: parsedMaterials,
      };

      if (editingProject.id) {
        await api.updateProject(editingProject.id, payload, token);
        notify('Project updated.');
      } else {
        await api.createProject(payload, token);
        notify('Project created.');
      }
      setEditingProject(null);
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save project.');
    }
  };

  const saveService = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !editingService) return;
    try {
      if (editingService.id) {
        await api.updateService(editingService.id, editingService, token);
        notify('Service updated.');
      } else {
        await api.createService(editingService, token);
        notify('Service created.');
      }
      setEditingService(null);
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save service.');
    }
  };

  const saveTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !editingTestimonial) return;
    try {
      if (editingTestimonial.id) {
        await api.updateTestimonial(editingTestimonial.id, editingTestimonial, token);
        notify('Testimonial updated.');
      } else {
        await api.createTestimonial(editingTestimonial, token);
        notify('Testimonial added.');
      }
      setEditingTestimonial(null);
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save testimonial.');
    }
  };

  const savePost = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !editingPost) return;
    try {
      if (editingPost.id) {
        await api.updateBlog(editingPost.id, editingPost, token);
        notify('Article updated.');
      } else {
        await api.createBlog(editingPost, token);
        notify('Article published.');
      }
      setEditingPost(null);
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save article.');
    }
  };

  // --- Unauthenticated View (Login / First-Run Setup) ---
  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F7F4] px-6 pt-24 pb-16">
        <div className="w-full max-w-md border border-[#EAEAEA] bg-white p-10 md:p-12">
          <p className="text-xs tracking-[0.16em] text-[#947851]">Studio Portal</p>
          <h1 className="mt-3 font-display text-4xl font-normal text-[#202020]">
            {authStatus?.requiresSetup ? 'Claim Admin Access' : 'Sign In'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5E5E]">
            {authStatus?.requiresSetup
              ? 'First-run setup: create your studio administrator password to manage projects, services, journal essays, and enquiries.'
              : 'Enter your studio credentials to manage portfolio commissions and client enquiries.'}
          </p>

          {authError && (
            <div className="mt-6 border border-[#B45448]/35 bg-[#FDF5F4] p-3.5 text-xs text-[#7D2E24]">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-xs tracking-[0.06em] text-[#5E5E5E]">
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border-b border-[#CFCAC0] bg-transparent py-2.5 text-sm text-[#202020] focus:border-[#B89B72] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs tracking-[0.06em] text-[#5E5E5E]">
                {authStatus?.requiresSetup ? 'Choose Admin Password (min 8 chars)' : 'Password'}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={authStatus?.requiresSetup ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-2 w-full border-b border-[#CFCAC0] bg-transparent py-2.5 text-sm text-[#202020] focus:border-[#B89B72] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={authBusy}
              className="mt-4 w-full bg-[#202020] py-3.5 text-xs font-medium tracking-[0.12em] text-white transition-colors hover:bg-[#B89B72] disabled:opacity-60"
            >
              {authBusy
                ? 'Verifying…'
                : authStatus?.requiresSetup
                ? 'Create Admin Account'
                : 'Enter Dashboard'}
            </button>
          </form>

          <p className="mt-8 border-t border-[#EAEAEA] pt-5 text-center text-xs text-[#777777]">
            <Link to="/" className="hover:text-[#202020]">
              ← Return to Atelier Verre website
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;

  const tabs: { id: AdminTab; label: string; count?: number }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'projects', label: 'Projects', count: projects.length },
    { id: 'services', label: 'Services', count: services.length },
    { id: 'testimonials', label: 'Testimonials', count: testimonials.length },
    { id: 'journal', label: 'Journal', count: posts.length },
    { id: 'enquiries', label: 'Enquiries', count: newEnquiriesCount || enquiries.length },
    { id: 'database', label: 'Supabase SQL' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F4] pt-20 text-[#202020]">
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 border border-[#B89B72] bg-white px-5 py-3.5 text-xs font-medium tracking-[0.04em] text-[#202020] shadow-md"
        >
          {toast}
        </div>
      )}

      {/* Admin Top Header */}
      <div className="border-b border-[#EAEAEA] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-8 md:px-12 lg:px-16">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#947851]">Content Management</p>
            <h1 className="mt-1 font-display text-3xl font-normal text-[#202020]">
              Studio Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden text-xs text-[#777777] sm:inline">
              {adminUser?.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border border-[#D8D4CC] px-4 py-2 text-xs text-[#202020] transition-colors hover:border-[#202020]"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-6 md:px-12 lg:px-16">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`border-b-2 pb-4 text-xs tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[#B89B72] font-medium text-[#202020]'
                    : 'border-transparent text-[#777777] hover:text-[#202020]'
                }`}
              >
                {t.label}
                {typeof t.count === 'number' && (
                  <span className="ml-2 tabular-nums text-[#947851]">{t.count}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1440px] px-6 py-12 md:px-12 lg:px-16">
        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-5">
              {[
                { label: 'Projects', value: projects.length, go: 'projects' as AdminTab },
                { label: 'Services', value: services.length, go: 'services' as AdminTab },
                { label: 'Testimonials', value: testimonials.length, go: 'testimonials' as AdminTab },
                { label: 'Journal Essays', value: posts.length, go: 'journal' as AdminTab },
                { label: 'Enquiries', value: enquiries.length, go: 'enquiries' as AdminTab },
              ].map((stat) => (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() => setTab(stat.go)}
                  className="border border-[#EAEAEA] bg-white p-6 text-left transition-colors hover:border-[#B89B72]"
                >
                  <p className="text-xs tracking-[0.08em] text-[#777777]">{stat.label}</p>
                  <p className="mt-3 font-display text-4xl font-normal tabular-nums text-[#202020]">
                    {stat.value}
                  </p>
                </button>
              ))}
            </div>

            <div className="border border-[#EAEAEA] bg-white p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#EAEAEA] pb-5">
                <h2 className="font-display text-2xl font-normal">Recent Enquiries</h2>
                <button
                  type="button"
                  onClick={() => setTab('enquiries')}
                  className="text-xs text-[#947851] hover:underline"
                >
                  Manage All
                </button>
              </div>
              {enquiries.length === 0 ? (
                <p className="py-8 text-sm text-[#777777]">No enquiries received yet.</p>
              ) : (
                <div className="divide-y divide-[#EAEAEA]">
                  {enquiries.slice(0, 4).map((enq) => (
                    <div key={enq.id} className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm">
                      <div>
                        <p className="font-medium text-[#202020]">{enq.client_name}</p>
                        <p className="text-xs text-[#777777]">
                          {enq.service_type} · {enq.project_budget}
                        </p>
                      </div>
                      <span className="text-xs tracking-[0.06em] text-[#947851] capitalize">
                        {enq.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && (
          <div>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-3xl font-normal">Portfolio Projects</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingProject({
                    title: '',
                    category: 'Luxury Residential',
                    location: '',
                    area_sqm: '',
                    year: '2025',
                    summary: '',
                    description: '',
                    design_approach: '',
                    materials: [],
                    cover_image: DEFAULT_IMAGES[0].url,
                    images: [],
                    featured: true,
                    published: true,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#202020] px-5 py-3 text-xs font-medium tracking-[0.1em] text-white hover:bg-[#B89B72]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Project
              </button>
            </div>

            <div className="overflow-x-auto border border-[#EAEAEA] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#EAEAEA] bg-[#F8F7F4] text-xs tracking-[0.08em] text-[#777777]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Project</th>
                    <th className="px-6 py-4 font-medium">Category</th>
                    <th className="px-6 py-4 font-medium">Location</th>
                    <th className="px-6 py-4 font-medium">Visibility</th>
                    <th className="px-6 py-4 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAEAEA]">
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={p.cover_image}
                            alt={p.title}
                            className="h-12 w-16 object-cover bg-[#F8F7F4]"
                          />
                          <div>
                            <p className="font-medium text-[#202020]">{p.title}</p>
                            <Link
                              to={`/projects/${p.slug}`}
                              className="inline-flex items-center gap-1 text-xs text-[#777777] hover:text-[#947851]"
                            >
                              View live <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#5E5E5E]">{p.category}</td>
                      <td className="px-6 py-4 text-[#5E5E5E]">{p.location}</td>
                      <td className="px-6 py-4 text-xs text-[#5E5E5E]">
                        {p.published ? 'Published' : 'Draft'}
                        {p.featured ? ' · Featured' : ''}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setEditingProject(p)}
                          aria-label={`Edit ${p.title}`}
                          className="mr-3 inline-flex p-2 text-[#5E5E5E] hover:text-[#202020]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            if (!token) return;
                            await api.deleteProject(p.id, token);
                            await loadAllData(token);
                            notify('Project removed.');
                          }}
                          aria-label={`Delete ${p.title}`}
                          className="inline-flex p-2 text-[#777777] hover:text-[#9B2C2C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {tab === 'services' && (
          <div>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-3xl font-normal">Services</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingService({
                    title: '',
                    short_description: '',
                    description: '',
                    image_url: DEFAULT_IMAGES[0].url,
                    published: true,
                    display_order: services.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#202020] px-5 py-3 text-xs font-medium tracking-[0.1em] text-white hover:bg-[#B89B72]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Service
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {services.map((svc) => (
                <div key={svc.id} className="flex flex-col justify-between border border-[#EAEAEA] bg-white p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl font-normal text-[#202020]">{svc.title}</h3>
                      <span className="text-xs text-[#777777]">{svc.published ? 'Published' : 'Hidden'}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#5E5E5E]">{svc.short_description}</p>
                  </div>
                  <div className="mt-5 flex justify-end gap-3 border-t border-[#F0EEEA] pt-4">
                    <button
                      type="button"
                      onClick={() => setEditingService(svc)}
                      className="text-xs text-[#202020] hover:text-[#B89B72]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!token) return;
                        await api.deleteService(svc.id, token);
                        await loadAllData(token);
                        notify('Service removed.');
                      }}
                      className="text-xs text-[#777777] hover:text-[#9B2C2C]"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {tab === 'testimonials' && (
          <div>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-3xl font-normal">Testimonials</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingTestimonial({
                    client_name: '',
                    project_type: '',
                    location: '',
                    feedback: '',
                    published: true,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#202020] px-5 py-3 text-xs font-medium tracking-[0.1em] text-white hover:bg-[#B89B72]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Testimonial
              </button>
            </div>
            <div className="space-y-4">
              {testimonials.map((t) => (
                <div key={t.id} className="border border-[#EAEAEA] bg-white p-6">
                  <p className="font-display text-xl italic text-[#202020]">“{t.feedback}”</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#777777]">
                    <span>
                      <strong className="text-[#202020]">{t.client_name}</strong> · {t.project_type}
                    </span>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setEditingTestimonial(t)}
                        className="text-[#202020] hover:text-[#B89B72]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!token) return;
                          await api.deleteTestimonial(t.id, token);
                          await loadAllData(token);
                          notify('Testimonial removed.');
                        }}
                        className="text-[#777777] hover:text-[#9B2C2C]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* JOURNAL TAB */}
        {tab === 'journal' && (
          <div>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-3xl font-normal">Journal Articles</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingPost({
                    title: '',
                    category: 'Design Trends',
                    author: 'Atelier Verre Editorial',
                    read_time: '5 min read',
                    excerpt: '',
                    content: '',
                    cover_image: DEFAULT_IMAGES[0].url,
                    published: true,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#202020] px-5 py-3 text-xs font-medium tracking-[0.1em] text-white hover:bg-[#B89B72]"
              >
                <Plus className="h-3.5 w-3.5" /> New Article
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <div key={post.id} className="flex flex-col border border-[#EAEAEA] bg-white">
                  <img src={post.cover_image} alt={post.title} className="aspect-[16/10] w-full object-cover" />
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[#777777]">
                        {post.category} · {post.published ? 'Published' : 'Draft'}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-[#202020]">{post.title}</h3>
                    </div>
                    <div className="mt-5 flex justify-end gap-4 border-t border-[#F0EEEA] pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() => setEditingPost(post)}
                        className="text-[#202020] hover:text-[#B89B72]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!token) return;
                          await api.deleteBlog(post.id, token);
                          await loadAllData(token);
                          notify('Article removed.');
                        }}
                        className="text-[#777777] hover:text-[#9B2C2C]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {tab === 'enquiries' && (
          <div>
            <h2 className="mb-8 font-display text-3xl font-normal">Client Enquiries</h2>
            <div className="space-y-4">
              {enquiries.length === 0 ? (
                <div className="border border-[#EAEAEA] bg-white p-12 text-center text-sm text-[#777777]">
                  No enquiries submitted yet.
                </div>
              ) : (
                enquiries.map((enq) => (
                  <div key={enq.id} className="border border-[#EAEAEA] bg-white p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-normal text-[#202020]">
                          {enq.client_name}
                        </h3>
                        <p className="mt-1 text-xs text-[#777777]">
                          {enq.email} · <span className="tabular-nums">{enq.phone}</span>
                          {enq.project_location ? ` · ${enq.project_location}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <select
                          aria-label={`Status for ${enq.client_name}`}
                          value={enq.status}
                          onChange={async (e) => {
                            if (!token) return;
                            await api.updateEnquiryStatus(
                              enq.id,
                              e.target.value as EnquiryStatus,
                              token
                            );
                            await loadAllData(token);
                            notify('Enquiry status updated.');
                          }}
                          className="border border-[#D8D4CC] bg-white px-3 py-1.5 text-xs text-[#202020]"
                        >
                          <option value="new">New</option>
                          <option value="in_review">In Review</option>
                          <option value="quoted">Quoted</option>
                          <option value="completed">Completed</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={async () => {
                            if (!token) return;
                            await api.deleteEnquiry(enq.id, token);
                            await loadAllData(token);
                            notify('Enquiry deleted.');
                          }}
                          aria-label="Delete enquiry"
                          className="p-1.5 text-[#777777] hover:text-[#9B2C2C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-xs tracking-[0.04em] text-[#947851]">
                      {enq.service_type} · {enq.project_budget}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5E5E5E]">{enq.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SUPABASE SQL FILES TAB */}
        {tab === 'database' && (
          <div className="max-w-3xl border border-[#EAEAEA] bg-white p-8 md:p-10">
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-[#B89B72]" />
              <h2 className="font-display text-3xl font-normal">Supabase Database Files</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#5E5E5E]">
              Active backend mode:{' '}
              <strong className="text-[#202020]">
                {authStatus?.mode === 'supabase'
                  ? 'Connected to Supabase PostgreSQL & Storage'
                  : 'Lightweight local JSON persistence (zero-config preview mode)'}
              </strong>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5E5E]">
              Ready-to-run SQL scripts are saved inside your project folder under{' '}
              <code className="bg-[#F8F7F4] px-1.5 py-0.5 text-xs">/supabase/</code>:
            </p>
            <ul className="mt-6 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA] text-sm">
              <li className="py-4">
                <strong className="text-[#202020]">supabase/001_schema.sql</strong>
                <p className="mt-1 text-xs text-[#5E5E5E]">
                  Creates all 7 tables (admins, projects, project_images, services, testimonials,
                  blog_posts, enquiries), indexes, triggers, and Row Level Security policies.
                </p>
              </li>
              <li className="py-4">
                <strong className="text-[#202020]">supabase/002_storage.sql</strong>
                <p className="mt-1 text-xs text-[#5E5E5E]">
                  Creates the public-read portfolio-media bucket with admin-only write policies.
                </p>
              </li>
              <li className="py-4">
                <strong className="text-[#202020]">supabase/003_seed.sql</strong>
                <p className="mt-1 text-xs text-[#5E5E5E]">
                  Populates initial luxury projects, services, testimonials, and journal essays.
                </p>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-[#777777]">
              Set <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> in your{' '}
              <code>.env</code> file to switch the Express API automatically to live Supabase.
            </p>
          </div>
        )}
      </div>

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-8">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h3 className="font-display text-2xl font-normal">
                {editingProject.id ? 'Edit Project' : 'New Project'}
              </h3>
              <button type="button" onClick={() => setEditingProject(null)}>
                <X className="h-5 w-5 text-[#777777]" />
              </button>
            </div>
            <form onSubmit={saveProject} className="mt-6 space-y-5 text-sm">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#777777]">Title *</label>
                  <input
                    required
                    value={editingProject.title || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="mt-1 w-full border border-[#D8D4CC] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#777777]">Category *</label>
                  <select
                    value={editingProject.category || 'Luxury Residential'}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="mt-1 w-full border border-[#D8D4CC] px-3 py-2"
                  >
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs text-[#777777]">Location *</label>
                  <input
                    required
                    value={editingProject.location || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                    className="mt-1 w-full border border-[#D8D4CC] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#777777]">Area</label>
                  <input
                    value={editingProject.area_sqm || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, area_sqm: e.target.value })}
                    placeholder="650 sqm"
                    className="mt-1 w-full border border-[#D8D4CC] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#777777]">Year</label>
                  <input
                    value={editingProject.year || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                    className="mt-1 w-full border border-[#D8D4CC] px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#777777]">Cover Image URL *</label>
                <div className="mt-1 flex gap-2">
                  <input
                    required
                    value={editingProject.cover_image || ''}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, cover_image: e.target.value })
                    }
                    className="w-full border border-[#D8D4CC] px-3 py-2"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 border border-[#D8D4CC] px-3 py-2 text-xs whitespace-nowrap hover:bg-[#F8F7F4]">
                    <Upload className="h-3.5 w-3.5" />
                    {uploading ? '…' : 'Upload'}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleImageFileUpload(file, (url) =>
                            setEditingProject((prev) => (prev ? { ...prev, cover_image: url } : null))
                          );
                        }
                      }}
                    />
                  </label>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DEFAULT_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setEditingProject({ ...editingProject, cover_image: img.url })}
                      className="border border-[#EAEAEA] px-2 py-1 text-[11px] text-[#5E5E5E] hover:border-[#B89B72]"
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#777777]">Summary</label>
                <input
                  value={editingProject.summary || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                  className="mt-1 w-full border border-[#D8D4CC] px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-xs text-[#777777]">Full Description *</label>
                <textarea
                  required
                  rows={4}
                  value={editingProject.description || ''}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, description: e.target.value })
                  }
                  className="mt-1 w-full border border-[#D8D4CC] px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-xs text-[#777777]">
                  Gallery Queue ({(editingProject.images || []).length} images — new uploads append without replacing defaults)
                </label>
                <div className="mt-1 flex flex-wrap gap-2 sm:flex-nowrap">
                  <input
                    value={galleryInput}
                    onChange={(e) => setGalleryInput(e.target.value)}
                    placeholder="Paste image URL to queue in gallery"
                    className="w-full border border-[#D8D4CC] px-3 py-2"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!galleryInput.trim()) return;
                      const current = editingProject.images || [];
                      setEditingProject({
                        ...editingProject,
                        images: [
                          ...current,
                          {
                            id: `g-${Date.now()}`,
                            image_url: galleryInput.trim(),
                            caption: '',
                            display_order: current.length,
                          },
                        ],
                      });
                      setGalleryInput('');
                      notify('Image queued in gallery.');
                    }}
                    className="border border-[#D8D4CC] px-4 py-2 text-xs whitespace-nowrap hover:bg-[#F8F7F4]"
                  >
                    Queue URL
                  </button>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 border border-[#D8D4CC] px-3 py-2 text-xs whitespace-nowrap hover:bg-[#F8F7F4]">
                    <Upload className="h-3.5 w-3.5" />
                    {uploading ? '…' : 'Upload & Queue'}
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []);
                        for (const file of files) {
                          await handleImageFileUpload(file, (url) =>
                            setEditingProject((prev) => {
                              if (!prev) return null;
                              const current = prev.images || [];
                              return {
                                ...prev,
                                images: [
                                  ...current,
                                  {
                                    id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                                    image_url: url,
                                    caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
                                    display_order: current.length,
                                  },
                                ],
                              };
                            })
                          );
                        }
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
                {(editingProject.images || []).length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(editingProject.images || []).map((img, i) => (
                      <div key={img.id || i} className="relative">
                        <img src={img.image_url} alt={img.caption || ''} className="h-14 w-20 object-cover border border-[#EAEAEA]" />
                        <span className="absolute bottom-0 left-0 bg-black/65 px-1 text-[9px] tabular-nums text-white">
                          {i + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProject({
                              ...editingProject,
                              images: (editingProject.images || []).filter((_, idx) => idx !== i),
                            })
                          }
                          className="absolute -right-1 -top-1 bg-[#202020] p-0.5 text-white"
                          aria-label="Remove queued image"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProject.published)}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, published: e.target.checked })
                    }
                  />
                  Published
                </label>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProject.featured)}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, featured: e.target.checked })
                    }
                  />
                  Featured on Home
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#EAEAEA] pt-5">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="border border-[#D8D4CC] px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#202020] px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-white hover:bg-[#B89B72]"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SERVICE EDITOR MODAL */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white p-8">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h3 className="font-display text-2xl font-normal">
                {editingService.id ? 'Edit Service' : 'New Service'}
              </h3>
              <button type="button" onClick={() => setEditingService(null)}>
                <X className="h-5 w-5 text-[#777777]" />
              </button>
            </div>
            <form onSubmit={saveService} className="mt-6 space-y-4 text-sm">
              <input
                required
                placeholder="Service Title"
                value={editingService.title || ''}
                onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <input
                placeholder="Short Summary"
                value={editingService.short_description || ''}
                onChange={(e) =>
                  setEditingService({ ...editingService, short_description: e.target.value })
                }
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <textarea
                required
                rows={4}
                placeholder="Detailed Description"
                value={editingService.description || ''}
                onChange={(e) =>
                  setEditingService({ ...editingService, description: e.target.value })
                }
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <input
                required
                placeholder="Image URL"
                value={editingService.image_url || ''}
                onChange={(e) => setEditingService({ ...editingService, image_url: e.target.value })}
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editingService.published !== false}
                  onChange={(e) =>
                    setEditingService({ ...editingService, published: e.target.checked })
                  }
                />
                Published
              </label>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="border border-[#D8D4CC] px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button type="submit" className="bg-[#202020] px-6 py-2.5 text-xs text-white">
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TESTIMONIAL EDITOR MODAL */}
      {editingTestimonial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white p-8">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h3 className="font-display text-2xl font-normal">
                {editingTestimonial.id ? 'Edit Testimonial' : 'New Testimonial'}
              </h3>
              <button type="button" onClick={() => setEditingTestimonial(null)}>
                <X className="h-5 w-5 text-[#777777]" />
              </button>
            </div>
            <form onSubmit={saveTestimonial} className="mt-6 space-y-4 text-sm">
              <input
                required
                placeholder="Client Name"
                value={editingTestimonial.client_name || ''}
                onChange={(e) =>
                  setEditingTestimonial({ ...editingTestimonial, client_name: e.target.value })
                }
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <input
                required
                placeholder="Project Type"
                value={editingTestimonial.project_type || ''}
                onChange={(e) =>
                  setEditingTestimonial({ ...editingTestimonial, project_type: e.target.value })
                }
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <input
                placeholder="Location"
                value={editingTestimonial.location || ''}
                onChange={(e) =>
                  setEditingTestimonial({ ...editingTestimonial, location: e.target.value })
                }
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <textarea
                required
                rows={4}
                placeholder="Client feedback quote"
                value={editingTestimonial.feedback || ''}
                onChange={(e) =>
                  setEditingTestimonial({ ...editingTestimonial, feedback: e.target.value })
                }
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingTestimonial(null)}
                  className="border border-[#D8D4CC] px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button type="submit" className="bg-[#202020] px-6 py-2.5 text-xs text-white">
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BLOG EDITOR MODAL */}
      {editingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-8">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h3 className="font-display text-2xl font-normal">
                {editingPost.id ? 'Edit Article' : 'New Article'}
              </h3>
              <button type="button" onClick={() => setEditingPost(null)}>
                <X className="h-5 w-5 text-[#777777]" />
              </button>
            </div>
            <form onSubmit={savePost} className="mt-6 space-y-4 text-sm">
              <input
                required
                placeholder="Article Title"
                value={editingPost.title || ''}
                onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <div className="grid grid-cols-2 gap-4">
                <select
                  value={editingPost.category || 'Design Trends'}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, category: e.target.value as BlogCategory })
                  }
                  className="w-full border border-[#D8D4CC] px-3 py-2"
                >
                  {BLOG_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  placeholder="Read time (e.g., 5 min read)"
                  value={editingPost.read_time || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, read_time: e.target.value })}
                  className="w-full border border-[#D8D4CC] px-3 py-2"
                />
              </div>
              <input
                required
                placeholder="Cover Image URL"
                value={editingPost.cover_image || ''}
                onChange={(e) => setEditingPost({ ...editingPost, cover_image: e.target.value })}
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <input
                placeholder="Short Excerpt"
                value={editingPost.excerpt || ''}
                onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <textarea
                required
                rows={7}
                placeholder="Full article content (separate paragraphs with blank lines)"
                value={editingPost.content || ''}
                onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                className="w-full border border-[#D8D4CC] px-3 py-2"
              />
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editingPost.published !== false}
                  onChange={(e) => setEditingPost({ ...editingPost, published: e.target.checked })}
                />
                Published
              </label>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingPost(null)}
                  className="border border-[#D8D4CC] px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button type="submit" className="bg-[#202020] px-6 py-2.5 text-xs text-white">
                  Save Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import type {
  AuthStatus,
  BlogPost,
  Enquiry,
  EnquiryStatus,
  Project,
  Service,
  Testimonial,
} from '../types/index.ts';

async function request<T>(url: string, options: RequestInit = {}, token?: string | null): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(url, { ...options, headers });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload?.error || `Request failed (${res.status})`);
  }
  return payload as T;
}

export const api = {
  // Public queries
  getProjects: (category?: string, featured?: boolean) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.set('category', category);
    if (featured) params.set('featured', 'true');
    const qs = params.toString();
    return request<{ data: Project[] }>(`/api/projects${qs ? `?${qs}` : ''}`).then((r) => r.data);
  },
  getProjectBySlug: (slug: string) =>
    request<{ data: Project }>(`/api/projects/${encodeURIComponent(slug)}`).then((r) => r.data),
  getServices: () => request<{ data: Service[] }>('/api/services').then((r) => r.data),
  getTestimonials: () => request<{ data: Testimonial[] }>('/api/testimonials').then((r) => r.data),
  getBlogPosts: () => request<{ data: BlogPost[] }>('/api/blog').then((r) => r.data),
  getBlogPostBySlug: (slug: string) =>
    request<{ data: BlogPost }>(`/api/blog/${encodeURIComponent(slug)}`).then((r) => r.data),
  submitEnquiry: (body: {
    client_name: string;
    email: string;
    phone: string;
    service_type: string;
    project_budget: string;
    project_location?: string;
    message: string;
    website?: string;
  }) =>
    request<{ data: { id: string; status: string }; message: string }>('/api/enquiries', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  // Auth
  getAuthStatus: () => request<AuthStatus>('/api/auth/status'),
  setupAdmin: (email: string, password: string) =>
    request<{ token: string; admin: { email: string; name: string; role: string } }>('/api/auth/setup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  loginAdmin: (email: string, password: string) =>
    request<{ token: string; admin: { email: string; name: string; role: string } }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  logoutAdmin: (token: string | null) =>
    request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }, token),
  getMe: (token: string) =>
    request<{ admin: { email: string; name: string; role: string } }>('/api/auth/me', {}, token),

  // Admin CRUD
  uploadMedia: (dataUrl: string, fileName: string, token: string) =>
    request<{ url: string }>('/api/upload', { method: 'POST', body: JSON.stringify({ dataUrl, fileName }) }, token),

  getAdminProjects: (token: string) =>
    request<{ data: Project[] }>('/api/admin/projects', {}, token).then((r) => r.data),
  createProject: (body: Partial<Project>, token: string) =>
    request<{ data: Project }>('/api/projects', { method: 'POST', body: JSON.stringify(body) }, token).then((r) => r.data),
  updateProject: (id: string, body: Partial<Project>, token: string) =>
    request<{ data: Project }>(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteProject: (id: string, token: string) =>
    request<{ ok: boolean }>(`/api/projects/${id}`, { method: 'DELETE' }, token),

  getAdminServices: (token: string) =>
    request<{ data: Service[] }>('/api/admin/services', {}, token).then((r) => r.data),
  createService: (body: Partial<Service>, token: string) =>
    request<{ data: Service }>('/api/services', { method: 'POST', body: JSON.stringify(body) }, token).then((r) => r.data),
  updateService: (id: string, body: Partial<Service>, token: string) =>
    request<{ data: Service }>(`/api/services/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteService: (id: string, token: string) =>
    request<{ ok: boolean }>(`/api/services/${id}`, { method: 'DELETE' }, token),

  getAdminTestimonials: (token: string) =>
    request<{ data: Testimonial[] }>('/api/admin/testimonials', {}, token).then((r) => r.data),
  createTestimonial: (body: Partial<Testimonial>, token: string) =>
    request<{ data: Testimonial }>('/api/testimonials', { method: 'POST', body: JSON.stringify(body) }, token).then((r) => r.data),
  updateTestimonial: (id: string, body: Partial<Testimonial>, token: string) =>
    request<{ data: Testimonial }>(`/api/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteTestimonial: (id: string, token: string) =>
    request<{ ok: boolean }>(`/api/testimonials/${id}`, { method: 'DELETE' }, token),

  getAdminBlog: (token: string) =>
    request<{ data: BlogPost[] }>('/api/admin/blog', {}, token).then((r) => r.data),
  createBlog: (body: Partial<BlogPost>, token: string) =>
    request<{ data: BlogPost }>('/api/blog', { method: 'POST', body: JSON.stringify(body) }, token).then((r) => r.data),
  updateBlog: (id: string, body: Partial<BlogPost>, token: string) =>
    request<{ data: BlogPost }>(`/api/blog/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteBlog: (id: string, token: string) =>
    request<{ ok: boolean }>(`/api/blog/${id}`, { method: 'DELETE' }, token),

  getEnquiries: (token: string) =>
    request<{ data: Enquiry[] }>('/api/enquiries', {}, token).then((r) => r.data),
  updateEnquiryStatus: (id: string, status: EnquiryStatus, token: string) =>
    request<{ data: Enquiry }>(`/api/enquiries/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }, token).then((r) => r.data),
  deleteEnquiry: (id: string, token: string) =>
    request<{ ok: boolean }>(`/api/enquiries/${id}`, { method: 'DELETE' }, token),
};

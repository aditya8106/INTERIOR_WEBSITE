const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "https://interior-website-c6a9.onrender.com" : "")
).replace(/\/$/, "");

function resolveApiUrls(value) {
  if (typeof value === "string") {
    return value.startsWith("/uploads/") && API_BASE_URL
      ? `${API_BASE_URL}${value}`
      : value;
  }
  if (Array.isArray(value)) {
    return value.map(resolveApiUrls);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, resolveApiUrls(child)])
    );
  }
  return value;
}

async function request(url, options = {}, token) {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers || {}
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  let res;
  try {
    res = await fetch(`${API_BASE_URL}${url}`, { ...options, headers });
  } catch {
    throw new Error("Unable to reach the server. Please wait a moment and try again.");
  }
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload?.error || `Request failed (${res.status})`);
  }
  return resolveApiUrls(payload);
}
const api = {
  // Public queries
  getProjects: (category, featured) => {
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (featured) params.set("featured", "true");
    const qs = params.toString();
    return request(`/api/projects${qs ? `?${qs}` : ""}`).then((r) => r.data);
  },
  getProjectBySlug: (slug) => request(`/api/projects/${encodeURIComponent(slug)}`).then((r) => r.data),
  getServices: () => request("/api/services").then((r) => r.data),
  getTestimonials: () => request("/api/testimonials").then((r) => r.data),
  getBlogPosts: () => request("/api/blog").then((r) => r.data),
  getBlogPostBySlug: (slug) => request(`/api/blog/${encodeURIComponent(slug)}`).then((r) => r.data),
  submitEnquiry: (body) => request("/api/enquiries", {
    method: "POST",
    body: JSON.stringify(body)
  }),
  // Auth
  getAuthStatus: () => request("/api/auth/status"),
  setupAdmin: (email, password) => request("/api/auth/setup", {
    method: "POST",
    body: JSON.stringify({ email, password })
  }),
  loginAdmin: (email, password) => request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  }),
  logoutAdmin: (token) => request("/api/auth/logout", { method: "POST" }, token),
  getMe: (token) => request("/api/auth/me", {}, token),
  // Admin CRUD
  uploadMedia: (dataUrl, fileName, token) => request("/api/upload", { method: "POST", body: JSON.stringify({ dataUrl, fileName }) }, token),
  getAdminProjects: (token) => request("/api/admin/projects", {}, token).then((r) => r.data),
  createProject: (body, token) => request("/api/projects", { method: "POST", body: JSON.stringify(body) }, token).then((r) => r.data),
  updateProject: (id, body, token) => request(`/api/projects/${id}`, { method: "PUT", body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteProject: (id, token) => request(`/api/projects/${id}`, { method: "DELETE" }, token),
  getAdminServices: (token) => request("/api/admin/services", {}, token).then((r) => r.data),
  createService: (body, token) => request("/api/services", { method: "POST", body: JSON.stringify(body) }, token).then((r) => r.data),
  updateService: (id, body, token) => request(`/api/services/${id}`, { method: "PUT", body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteService: (id, token) => request(`/api/services/${id}`, { method: "DELETE" }, token),
  getAdminTestimonials: (token) => request("/api/admin/testimonials", {}, token).then((r) => r.data),
  createTestimonial: (body, token) => request("/api/testimonials", { method: "POST", body: JSON.stringify(body) }, token).then((r) => r.data),
  updateTestimonial: (id, body, token) => request(`/api/testimonials/${id}`, { method: "PUT", body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteTestimonial: (id, token) => request(`/api/testimonials/${id}`, { method: "DELETE" }, token),
  getAdminBlog: (token) => request("/api/admin/blog", {}, token).then((r) => r.data),
  createBlog: (body, token) => request("/api/blog", { method: "POST", body: JSON.stringify(body) }, token).then((r) => r.data),
  updateBlog: (id, body, token) => request(`/api/blog/${id}`, { method: "PUT", body: JSON.stringify(body) }, token).then((r) => r.data),
  deleteBlog: (id, token) => request(`/api/blog/${id}`, { method: "DELETE" }, token),
  getEnquiries: (token) => request("/api/enquiries", {}, token).then((r) => r.data),
  updateEnquiryStatus: (id, status, token) => request(`/api/enquiries/${id}`, { method: "PUT", body: JSON.stringify({ status }) }, token).then((r) => r.data),
  deleteEnquiry: (id, token) => request(`/api/enquiries/${id}`, { method: "DELETE" }, token)
};
export {
  api
};

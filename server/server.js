import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import path from "node:path";
import fs from "node:fs";
import { StudioStore } from "./store.js";
import {
  createRequireAdminMiddleware,
  getBearerToken,
  hashPassword,
  issueSession,
  revokeSession,
  safeCompareString,
  verifyLocalSession,
  verifyPassword
} from "./auth.js";
import {
  blogSchema,
  enquirySchema,
  enquiryStatusUpdateSchema,
  loginSchema,
  projectSchema,
  serviceSchema,
  setupAdminSchema,
  slugify,
  testimonialSchema
} from "./validation.js";
export function createApp() {
  const app = express();
  const store = new StudioStore();
  const requireAdmin = createRequireAdminMiddleware(store.supabase);
  app.set("trust proxy", 1);
  const configuredOrigins = [
    process.env.FRONTEND_URL,
    process.env.CORS_ALLOWED_ORIGINS,
    process.env.APP_URL
  ].filter(Boolean).flatMap((value) => value.split(",")).map((value) => value.trim().replace(/\/$/, "")).filter(Boolean);
  const allowedOrigins = new Set([
    "https://interiorwebsite-git-main-aditya-maruthis-projects.vercel.app",
    ...configuredOrigins
  ]);
  const apiCors = (req, res, next) => {
    const requestHost = (req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim().toLowerCase();
    return cors({
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        const normalizedOrigin = origin.replace(/\/$/, "");
        let originHost = "";
        try {
          originHost = new URL(normalizedOrigin).host.toLowerCase();
        } catch {
          originHost = "";
        }
        const isSameOrigin = Boolean(requestHost && originHost && originHost === requestHost);
        const isLocalDev = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(normalizedOrigin);
        if (isSameOrigin || allowedOrigins.has(normalizedOrigin) || isLocalDev) {
          callback(null, true);
          return;
        }
        const corsErr = new Error("Origin is not allowed by CORS.");
        corsErr.status = 403;
        callback(corsErr);
      }
    })(req, res, next);
  };
  app.use("/api", apiCors);
  app.use("/uploads", apiCors);
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-XSS-Protection", "1; mode=block");
    next();
  });
  app.use(express.json({ limit: "8mb" }));
  app.use("/uploads", express.static(store.getUploadDir(), { fallthrough: true, maxAge: "7d" }));
  app.use("/uploads", (_req, res) => {
    res.status(404).json({ error: "Uploaded file not found." });
  });
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1e3,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please try again shortly." }
  });
  const enquiryLimiter = rateLimit({
    windowMs: 15 * 60 * 1e3,
    max: 12,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many enquiries submitted from this connection. Please try again later." }
  });
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1e3,
    max: 25,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many authentication attempts. Please wait a few minutes." }
  });
  app.use("/api", apiLimiter);
  const firstZodError = (issues) => issues[0]?.message || "Invalid input provided.";
  app.get("/robots.txt", (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get("host")}`;
    res.type("text/plain").send(
      `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/
Sitemap: ${baseUrl}/sitemap.xml
`
    );
  });
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get("host")}`).replace(/\/$/, "");
      const [projects, posts] = await Promise.all([
        store.listProjects(),
        store.listBlogPosts()
      ]);
      const staticRoutes = ["", "/about", "/services", "/projects", "/journal", "/contact"];
      const urls = [
        ...staticRoutes.map((route) => `${baseUrl}${route}`),
        ...projects.map((p) => `${baseUrl}/projects/${encodeURIComponent(p.slug)}`),
        ...posts.map((b) => `${baseUrl}/journal/${encodeURIComponent(b.slug)}`)
      ];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq></url>`).join("\n")}
</urlset>`;
      res.type("application/xml").send(xml);
    } catch {
      res.status(500).send("");
    }
  });
  // Health check route for Render and uptime monitoring
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "atelier-verre-api",
      storage: store.mode
    });
  });
  app.get("/api/auth/status", (_req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || "";
    const claimedCred = store.getLocalAdminCredential();
    const adminEmailHint = process.env.ADMIN_EMAIL?.trim() || claimedCred?.email || "admin@atelierverre.com";
    res.json({
      mode: store.mode,
      hasConfiguredAdmin: Boolean(envPasscode) || Boolean(claimedCred) || store.mode === "supabase",
      requiresSetup: !envPasscode && !claimedCred && store.mode === "local",
      adminEmailHint,
      storageProvider: store.mode === "supabase" ? "supabase" : "local-json"
    });
  });
  app.post("/api/auth/setup", authLimiter, (req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || "";
    if (envPasscode) {
      res.status(403).json({ error: "Admin passcode is already configured via environment variables." });
      return;
    }
    if (store.getLocalAdminCredential()) {
      res.status(409).json({ error: "Admin account has already been set up. Please sign in." });
      return;
    }
    const parsed = setupAdminSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    const hash = hashPassword(parsed.data.password);
    store.setLocalAdminCredential(parsed.data.email.toLowerCase(), hash);
    const session = issueSession(parsed.data.email.toLowerCase(), "Studio Director", "super_admin");
    res.status(201).json({
      token: session.token,
      admin: { email: session.email, name: session.name, role: session.role }
    });
  });
  app.post("/api/auth/login", authLimiter, async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    const { email, password } = parsed.data;
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || "";
    const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() || "admin@atelierverre.com";
    if (envPasscode) {
      if (!safeCompareString(password, envPasscode)) {
        res.status(401).json({ error: "Incorrect credentials." });
        return;
      }
      const session = issueSession(email?.toLowerCase() || envEmail, "Studio Director", "super_admin");
      res.json({
        token: session.token,
        admin: { email: session.email, name: session.name, role: session.role }
      });
      return;
    }
    if (store.supabase && email) {
      const { data, error } = await store.supabase.auth.signInWithPassword({ email, password });
      if (!error && data.session && data.user?.email) {
        const { data: adminRow } = await store.supabase.from("admins").select("name, email, role").or(`auth_user_id.eq.${data.user.id},email.eq.${data.user.email}`).maybeSingle();
        if (!adminRow) {
          res.status(403).json({ error: "Account is not authorized for the studio dashboard." });
          return;
        }
        res.json({
          token: data.session.access_token,
          admin: { email: adminRow.email, name: adminRow.name, role: adminRow.role }
        });
        return;
      }
    }
    const claimed = store.getLocalAdminCredential();
    if (claimed && verifyPassword(password, claimed.passwordHash)) {
      const session = issueSession(claimed.email, "Studio Director", "super_admin");
      res.json({
        token: session.token,
        admin: { email: session.email, name: session.name, role: session.role }
      });
      return;
    }
    res.status(401).json({ error: "Incorrect email or password." });
  });
  app.get("/api/auth/me", requireAdmin, (req, res) => {
    res.json({ admin: req.admin });
  });
  app.post("/api/auth/logout", (req, res) => {
    const token = getBearerToken(req);
    if (token && verifyLocalSession(token)) {
      revokeSession(token);
    }
    res.json({ ok: true });
  });
  app.post("/api/upload", requireAdmin, async (req, res) => {
    try {
      const { dataUrl, fileName } = req.body;
      if (!dataUrl || typeof dataUrl !== "string") {
        res.status(400).json({ error: "No image payload received." });
        return;
      }
      const url = await store.saveMedia(dataUrl, typeof fileName === "string" ? fileName : "studio-image");
      res.status(201).json({ url });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Upload failed." });
    }
  });
  app.get("/api/projects", async (req, res) => {
    try {
      const includeUnpublished = req.query.all === "true" && Boolean(getBearerToken(req) && verifyLocalSession(getBearerToken(req)));
      const category = typeof req.query.category === "string" ? req.query.category : void 0;
      const featured = req.query.featured === "true";
      const data = await store.listProjects({ includeUnpublished, category, featured });
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load portfolio projects." });
    }
  });
  app.get("/api/admin/projects", requireAdmin, async (_req, res) => {
    try {
      const data = await store.listProjects({ includeUnpublished: true });
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load admin projects." });
    }
  });
  app.get("/api/projects/:slug", async (req, res) => {
    try {
      const project = await store.getProjectBySlug(req.params.slug);
      if (!project) {
        res.status(404).json({ error: "Project not found." });
        return;
      }
      res.json({ data: project });
    } catch {
      res.status(500).json({ error: "Unable to load project details." });
    }
  });
  app.post("/api/projects", requireAdmin, async (req, res) => {
    const parsed = projectSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const slug = parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.title);
      const created = await store.createProject({
        ...parsed.data,
        slug,
        summary: parsed.data.summary || parsed.data.description.slice(0, 180),
        images: (parsed.data.images || []).map((img, i) => ({
          id: img.id || `img-${Date.now()}-${i}`,
          image_url: img.image_url,
          caption: img.caption || "",
          display_order: img.display_order ?? i
        }))
      });
      res.status(201).json({ data: created });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Unable to create project." });
    }
  });
  app.put("/api/projects/:id", requireAdmin, async (req, res) => {
    const parsed = projectSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const { images, ...rest } = parsed.data;
      const updatePayload = { ...rest };
      if (typeof rest.slug === "string" && rest.slug.length > 0) {
        updatePayload.slug = slugify(rest.slug);
      }
      if (Array.isArray(images)) {
        updatePayload.images = images.map((img, i) => ({
          id: img.id || `img-${Date.now()}-${i}`,
          image_url: img.image_url,
          caption: img.caption || "",
          display_order: img.display_order ?? i
        }));
      }
      const updated = await store.updateProject(req.params.id, updatePayload);
      if (!updated) {
        res.status(404).json({ error: "Project not found." });
        return;
      }
      res.json({ data: updated });
    } catch {
      res.status(500).json({ error: "Unable to update project." });
    }
  });
  app.delete("/api/projects/:id", requireAdmin, async (req, res) => {
    try {
      const ok = await store.deleteProject(req.params.id);
      if (!ok) {
        res.status(404).json({ error: "Project not found." });
        return;
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: "Unable to delete project." });
    }
  });
  app.get("/api/services", async (_req, res) => {
    try {
      const data = await store.listServices(false);
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load services." });
    }
  });
  app.get("/api/admin/services", requireAdmin, async (_req, res) => {
    try {
      const data = await store.listServices(true);
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load services." });
    }
  });
  app.post("/api/services", requireAdmin, async (req, res) => {
    const parsed = serviceSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const created = await store.createService({
        ...parsed.data,
        slug: parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.title),
        short_description: parsed.data.short_description || parsed.data.description.slice(0, 140)
      });
      res.status(201).json({ data: created });
    } catch {
      res.status(500).json({ error: "Unable to create service." });
    }
  });
  app.put("/api/services/:id", requireAdmin, async (req, res) => {
    const parsed = serviceSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const updated = await store.updateService(req.params.id, parsed.data);
      if (!updated) {
        res.status(404).json({ error: "Service not found." });
        return;
      }
      res.json({ data: updated });
    } catch {
      res.status(500).json({ error: "Unable to update service." });
    }
  });
  app.delete("/api/services/:id", requireAdmin, async (req, res) => {
    try {
      const ok = await store.deleteService(req.params.id);
      if (!ok) {
        res.status(404).json({ error: "Service not found." });
        return;
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: "Unable to delete service." });
    }
  });
  app.get("/api/testimonials", async (_req, res) => {
    try {
      const data = await store.listTestimonials(false);
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load testimonials." });
    }
  });
  app.get("/api/admin/testimonials", requireAdmin, async (_req, res) => {
    try {
      const data = await store.listTestimonials(true);
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load testimonials." });
    }
  });
  app.post("/api/testimonials", requireAdmin, async (req, res) => {
    const parsed = testimonialSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const created = await store.createTestimonial(parsed.data);
      res.status(201).json({ data: created });
    } catch {
      res.status(500).json({ error: "Unable to create testimonial." });
    }
  });
  app.put("/api/testimonials/:id", requireAdmin, async (req, res) => {
    const parsed = testimonialSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const updated = await store.updateTestimonial(req.params.id, parsed.data);
      if (!updated) {
        res.status(404).json({ error: "Testimonial not found." });
        return;
      }
      res.json({ data: updated });
    } catch {
      res.status(500).json({ error: "Unable to update testimonial." });
    }
  });
  app.delete("/api/testimonials/:id", requireAdmin, async (req, res) => {
    try {
      const ok = await store.deleteTestimonial(req.params.id);
      if (!ok) {
        res.status(404).json({ error: "Testimonial not found." });
        return;
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: "Unable to delete testimonial." });
    }
  });
  app.get("/api/blog", async (_req, res) => {
    try {
      const data = await store.listBlogPosts(false);
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load journal posts." });
    }
  });
  app.get("/api/admin/blog", requireAdmin, async (_req, res) => {
    try {
      const data = await store.listBlogPosts(true);
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load journal posts." });
    }
  });
  app.get("/api/blog/:slug", async (req, res) => {
    try {
      const post = await store.getBlogPostBySlug(req.params.slug);
      if (!post) {
        res.status(404).json({ error: "Article not found." });
        return;
      }
      res.json({ data: post });
    } catch {
      res.status(500).json({ error: "Unable to load article." });
    }
  });
  app.post("/api/blog", requireAdmin, async (req, res) => {
    const parsed = blogSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const created = await store.createBlogPost({
        ...parsed.data,
        slug: parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.title),
        excerpt: parsed.data.excerpt || parsed.data.content.slice(0, 170)
      });
      res.status(201).json({ data: created });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Unable to create article." });
    }
  });
  app.put("/api/blog/:id", requireAdmin, async (req, res) => {
    const parsed = blogSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const updateData = { ...parsed.data };
      if (updateData.slug) updateData.slug = slugify(updateData.slug);
      const updated = await store.updateBlogPost(req.params.id, updateData);
      if (!updated) {
        res.status(404).json({ error: "Article not found." });
        return;
      }
      res.json({ data: updated });
    } catch {
      res.status(500).json({ error: "Unable to update article." });
    }
  });
  app.delete("/api/blog/:id", requireAdmin, async (req, res) => {
    try {
      const ok = await store.deleteBlogPost(req.params.id);
      if (!ok) {
        res.status(404).json({ error: "Article not found." });
        return;
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: "Unable to delete article." });
    }
  });
  app.post("/api/enquiries", enquiryLimiter, async (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const { website: _honeypot, ...enquiryData } = parsed.data;
      const created = await store.createEnquiry(enquiryData);
      res.status(201).json({
        data: { id: created.id, status: created.status },
        message: "Thank you for your enquiry. Our studio director will reply within one business day."
      });
    } catch {
      res.status(500).json({ error: "Unable to record your enquiry at this moment." });
    }
  });
  app.get("/api/enquiries", requireAdmin, async (_req, res) => {
    try {
      const data = await store.listEnquiries();
      res.json({ data });
    } catch {
      res.status(500).json({ error: "Unable to load enquiries." });
    }
  });
  app.put("/api/enquiries/:id", requireAdmin, async (req, res) => {
    const parsed = enquiryStatusUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: firstZodError(parsed.error.issues) });
      return;
    }
    try {
      const updated = await store.updateEnquiryStatus(req.params.id, parsed.data.status);
      if (!updated) {
        res.status(404).json({ error: "Enquiry not found." });
        return;
      }
      res.json({ data: updated });
    } catch {
      res.status(500).json({ error: "Unable to update enquiry status." });
    }
  });
  app.delete("/api/enquiries/:id", requireAdmin, async (req, res) => {
    try {
      const ok = await store.deleteEnquiry(req.params.id);
      if (!ok) {
        res.status(404).json({ error: "Enquiry not found." });
        return;
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: "Unable to delete enquiry." });
    }
  });
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });
  app.use((err, _req, res, _next) => {
    const status = typeof err?.status === "number" ? err.status : 500;
    if (status >= 500) {
      console.error("Server error:", err.message);
    }
    res.status(status).json({
      error: status === 403 ? err.message : "An unexpected server error occurred."
    });
  });
  return app;
}

const app = createApp();
const isVercel = Boolean(process.env.VERCEL);

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  const isApiOnly = process.env.API_ONLY === "true";
  const port = Number(process.env.PORT) || 3e3;
  if (!isProd && !isApiOnly) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false
      },
      appType: "spa"
    });
    // HMR is disabled behind the preview proxy; serve a minimal client shim
    // so CSS modules still inject <style> tags without opening a doomed WebSocket.
    app.get("/@vite/client", (_req, res) => {
      res.type("application/javascript").send(`
const sheets = new Map();
export function updateStyle(id, content) {
  let el = sheets.get(id);
  if (!el) {
    el = document.createElement("style");
    el.setAttribute("type", "text/css");
    el.setAttribute("data-vite-dev-id", id);
    document.head.appendChild(el);
    sheets.set(id, el);
  }
  el.textContent = content;
}
export function removeStyle(id) {
  const el = sheets.get(id);
  if (el) {
    el.remove();
    sheets.delete(id);
  }
}
export function injectQuery(url) { return url; }
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {}
  };
}
export class ErrorOverlay extends HTMLElement {}
`);
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    const indexFile = path.join(distDir, "index.html");
    if (!isApiOnly && fs.existsSync(indexFile)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(indexFile);
      });
    } else {
      app.get("/", (_req, res) => {
        res.json({
          status: "ok",
          service: "atelier-verre-api",
          message: "Backend API is running."
        });
      });
    }
  }
  app.listen(port, "0.0.0.0", () => {
    console.log(`Atelier Verre server running on http://0.0.0.0:${port}`);
  });
}

if (!isVercel) {
  startServer().catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
}

export default app;

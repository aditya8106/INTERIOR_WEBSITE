import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import {
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_TESTIMONIALS,
  INITIAL_BLOG_POSTS,
  INITIAL_ENQUIRIES
} from "./seedData.js";
const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "atelier-data")
  : path.resolve(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "atelier-store.json");
const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
function ensureDirs() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  } catch (err) {
    console.warn("Storage directory init warning:", err.message);
  }
}
function mergeWithSeed(seedItems, dbItems, keyFn) {
  const safeDb = Array.isArray(dbItems) ? dbItems : [];
  const dbKeys = new Set(safeDb.map(keyFn).filter(Boolean));
  const remainingSeeds = structuredClone(seedItems).filter((item) => !dbKeys.has(keyFn(item)));
  return [...remainingSeeds, ...safeDb];
}
function normalizeProject(project) {
  const images = Array.isArray(project?.images)
    ? [...project.images].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
    : [];
  return { ...project, images };
}
function filterAndSortProjects(items, options) {
  let result = [...items];
  if (!options?.includeUnpublished) result = result.filter((p) => p.published);
  if (options?.category && options.category !== "All") result = result.filter((p) => p.category === options.category);
  if (options?.featured) result = result.filter((p) => p.featured);
  return result.sort((a, b) => {
    const orderDiff = (a.display_order ?? 99) - (b.display_order ?? 99);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
  });
}
function createInitialDb() {
  return {
    adminCredential: null,
    projects: structuredClone(INITIAL_PROJECTS),
    services: structuredClone(INITIAL_SERVICES),
    testimonials: structuredClone(INITIAL_TESTIMONIALS),
    blogPosts: structuredClone(INITIAL_BLOG_POSTS),
    enquiries: structuredClone(INITIAL_ENQUIRIES)
  };
}
class StudioStore {
  supabase;
  mode;
  storageBucket;
  localDb;
  constructor() {
    ensureDirs();
    const url = process.env.SUPABASE_URL?.trim() || "";
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
    this.storageBucket = process.env.SUPABASE_STORAGE_BUCKET?.trim() || "portfolio-media";
    if (url && serviceKey) {
      this.supabase = createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
      this.mode = "supabase";
    } else {
      this.supabase = null;
      this.mode = "local";
    }
    this.localDb = this.loadLocalDb();
  }
  loadLocalDb() {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, "utf-8");
        const parsed = JSON.parse(raw);
        const loadedProjects = mergeWithSeed(
          INITIAL_PROJECTS,
          Array.isArray(parsed.projects) ? parsed.projects.map((p) => {
            const seedMatch = INITIAL_PROJECTS.find((sp) => sp.slug === p.slug);
            if (!seedMatch || !seedMatch.images) return p;
            const currentImgs = Array.isArray(p.images) ? [...p.images] : [];
            for (const seedImg of seedMatch.images) {
              if (!currentImgs.some((img) => img.image_url === seedImg.image_url)) {
                currentImgs.push({
                  ...seedImg,
                  display_order: currentImgs.length
                });
              }
            }
            return { ...p, images: currentImgs };
          }) : [],
          (p) => p.slug
        );
        return {
          adminCredential: parsed.adminCredential ?? null,
          projects: loadedProjects,
          services: mergeWithSeed(INITIAL_SERVICES, parsed.services, (s) => s.slug),
          testimonials: mergeWithSeed(INITIAL_TESTIMONIALS, parsed.testimonials, (t) => t.client_name?.toLowerCase()),
          blogPosts: mergeWithSeed(INITIAL_BLOG_POSTS, parsed.blogPosts, (b) => b.slug),
          enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : structuredClone(INITIAL_ENQUIRIES)
        };
      }
    } catch {
    }
    const fresh = createInitialDb();
    this.saveLocalDb(fresh);
    return fresh;
  }
  saveLocalDb(db = this.localDb) {
    try {
      ensureDirs();
      const tmp = `${DATA_FILE}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf-8");
      fs.renameSync(tmp, DATA_FILE);
    } catch (err) {
      console.error("Failed to persist local studio data:", err);
    }
  }
  // ---- Admin Auth Credential (for lightweight mode / fallback) ----
  getLocalAdminCredential() {
    return this.localDb.adminCredential;
  }
  setLocalAdminCredential(email, passwordHash) {
    this.localDb.adminCredential = {
      email,
      passwordHash,
      claimedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.saveLocalDb();
  }
  // ---- Projects ----
  async listProjects(options) {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase
          .from("projects")
          .select("*, images:project_images(id, image_url, caption, display_order)")
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false });
        if (error) throw error;
        const dbProjects = (data || []).map(normalizeProject);
        const merged = mergeWithSeed(INITIAL_PROJECTS, dbProjects, (p) => p.slug);
        return filterAndSortProjects(merged, options);
      } catch (err) {
        console.warn("Supabase projects unavailable, serving seed data:", err.message);
        return filterAndSortProjects(structuredClone(INITIAL_PROJECTS), options);
      }
    }
    return filterAndSortProjects(this.localDb.projects, options);
  }
  async getProjectBySlug(slug, includeUnpublished = false) {
    if (this.supabase) {
      try {
        let query = this.supabase
          .from("projects")
          .select("*, images:project_images(id, image_url, caption, display_order)")
          .eq("slug", slug);
        if (!includeUnpublished) query = query.eq("published", true);
        const { data, error } = await query.maybeSingle();
        if (error) throw error;
        if (data) return normalizeProject(data);
      } catch (err) {
        console.warn("Supabase project lookup failed, checking seed data:", err.message);
      }
    }
    const localFound = this.localDb.projects.find(
      (p) => p.slug === slug && (includeUnpublished || p.published)
    );
    if (localFound) return structuredClone(localFound);
    const seedFound = INITIAL_PROJECTS.find(
      (p) => p.slug === slug && (includeUnpublished || p.published)
    );
    return seedFound ? structuredClone(seedFound) : null;
  }
  async createProject(payload) {
    if (this.supabase) {
      const { images = [], ...projectFields } = payload;
      const { data, error } = await this.supabase.from("projects").insert(projectFields).select("*").single();
      if (error) throw new Error(error.code === "23505" ? "A project with this slug already exists." : "Failed to create project.");
      if (images.length > 0) {
        const rows = images.map((img, idx) => ({
          project_id: data.id,
          image_url: img.image_url,
          caption: img.caption || "",
          display_order: img.display_order ?? idx
        }));
        await this.supabase.from("project_images").insert(rows);
      }
      const created = await this.getProjectBySlug(data.slug, true);
      return created || data;
    }
    if (this.localDb.projects.some((p) => p.slug === payload.slug)) {
      throw new Error("A project with this slug already exists.");
    }
    const maxOrder = this.localDb.projects.reduce((max, p) => Math.max(max, p.display_order ?? 0), 0);
    const queuedImages = (payload.images || []).map((img, idx) => ({
      id: img.id || `img-${crypto.randomUUID()}`,
      image_url: img.image_url,
      caption: img.caption || "",
      display_order: img.display_order ?? idx + 1
    }));
    if (payload.cover_image && !queuedImages.some((img) => img.image_url === payload.cover_image)) {
      queuedImages.unshift({
        id: `img-${crypto.randomUUID()}`,
        image_url: payload.cover_image,
        caption: payload.summary || payload.title,
        display_order: 0
      });
    }
    const newProject = {
      ...payload,
      id: `proj-${crypto.randomUUID()}`,
      display_order: payload.display_order || maxOrder + 1,
      images: queuedImages,
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.localDb.projects.push(newProject);
    this.saveLocalDb();
    return newProject;
  }
  async updateProject(id, payload) {
    if (this.supabase) {
      const { images, ...projectFields } = payload;
      const { data, error } = await this.supabase.from("projects").update(projectFields).eq("id", id).select("*").maybeSingle();
      if (error) throw new Error("Failed to update project.");
      if (!data) return null;
      if (Array.isArray(images)) {
        await this.supabase.from("project_images").delete().eq("project_id", id);
        if (images.length > 0) {
          await this.supabase.from("project_images").insert(
            images.map((img, idx2) => ({
              project_id: id,
              image_url: img.image_url,
              caption: img.caption || "",
              display_order: img.display_order ?? idx2
            }))
          );
        }
      }
      return await this.getProjectBySlug(data.slug, true) || data;
    }
    const idx = this.localDb.projects.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const current = this.localDb.projects[idx];
    const baseImages = Array.isArray(payload.images) ? payload.images.map((img, i) => ({
      id: img.id || `img-${crypto.randomUUID()}`,
      image_url: img.image_url,
      caption: img.caption || "",
      display_order: img.display_order ?? i
    })) : [...current.images || []];
    if (payload.cover_image && !baseImages.some((img) => img.image_url === payload.cover_image)) {
      baseImages.push({
        id: `img-${crypto.randomUUID()}`,
        image_url: payload.cover_image,
        caption: payload.summary || current.summary || current.title,
        display_order: baseImages.length
      });
    }
    const updated = {
      ...current,
      ...payload,
      id: current.id,
      created_at: current.created_at,
      images: baseImages
    };
    this.localDb.projects[idx] = updated;
    this.saveLocalDb();
    return updated;
  }
  async deleteProject(id) {
    if (this.supabase) {
      const { error } = await this.supabase.from("projects").delete().eq("id", id);
      if (error) throw new Error("Failed to delete project.");
      return true;
    }
    const before = this.localDb.projects.length;
    this.localDb.projects = this.localDb.projects.filter((p) => p.id !== id);
    if (this.localDb.projects.length !== before) {
      this.saveLocalDb();
      return true;
    }
    return false;
  }
  // ---- Services ----
  async listServices(includeUnpublished = false) {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase.from("services").select("*").order("display_order", { ascending: true });
        if (error) throw error;
        const merged = mergeWithSeed(INITIAL_SERVICES, data, (s) => s.slug);
        return merged.filter((s) => includeUnpublished || s.published).sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
      } catch (err) {
        console.warn("Supabase services unavailable, serving seed data:", err.message);
        return structuredClone(INITIAL_SERVICES).filter((s) => includeUnpublished || s.published).sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
      }
    }
    return this.localDb.services.filter((s) => includeUnpublished || s.published).sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
  }
  async createService(payload) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("services").insert(payload).select("*").single();
      if (error) throw new Error("Failed to create service.");
      return data;
    }
    const item = { ...payload, id: `svc-${crypto.randomUUID()}` };
    this.localDb.services.push(item);
    this.saveLocalDb();
    return item;
  }
  async updateService(id, payload) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("services").update(payload).eq("id", id).select("*").maybeSingle();
      if (error) throw new Error("Failed to update service.");
      return data;
    }
    const idx = this.localDb.services.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    this.localDb.services[idx] = { ...this.localDb.services[idx], ...payload, id };
    this.saveLocalDb();
    return this.localDb.services[idx];
  }
  async deleteService(id) {
    if (this.supabase) {
      const { error } = await this.supabase.from("services").delete().eq("id", id);
      if (error) throw new Error("Failed to delete service.");
      return true;
    }
    const before = this.localDb.services.length;
    this.localDb.services = this.localDb.services.filter((s) => s.id !== id);
    if (this.localDb.services.length !== before) {
      this.saveLocalDb();
      return true;
    }
    return false;
  }
  // ---- Testimonials ----
  async listTestimonials(includeUnpublished = false) {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase.from("testimonials").select("*").order("display_order", { ascending: true });
        if (error) throw error;
        const merged = mergeWithSeed(INITIAL_TESTIMONIALS, data, (t) => t.client_name?.toLowerCase());
        return merged.filter((t) => includeUnpublished || t.published).sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
      } catch (err) {
        console.warn("Supabase testimonials unavailable, serving seed data:", err.message);
        return structuredClone(INITIAL_TESTIMONIALS).filter((t) => includeUnpublished || t.published).sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
      }
    }
    return this.localDb.testimonials.filter((t) => includeUnpublished || t.published).sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
  }
  async createTestimonial(payload) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("testimonials").insert(payload).select("*").single();
      if (error) throw new Error("Failed to create testimonial.");
      return data;
    }
    const item = { ...payload, id: `test-${crypto.randomUUID()}` };
    this.localDb.testimonials.push(item);
    this.saveLocalDb();
    return item;
  }
  async updateTestimonial(id, payload) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("testimonials").update(payload).eq("id", id).select("*").maybeSingle();
      if (error) throw new Error("Failed to update testimonial.");
      return data;
    }
    const idx = this.localDb.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    this.localDb.testimonials[idx] = { ...this.localDb.testimonials[idx], ...payload, id };
    this.saveLocalDb();
    return this.localDb.testimonials[idx];
  }
  async deleteTestimonial(id) {
    if (this.supabase) {
      const { error } = await this.supabase.from("testimonials").delete().eq("id", id);
      if (error) throw new Error("Failed to delete testimonial.");
      return true;
    }
    const before = this.localDb.testimonials.length;
    this.localDb.testimonials = this.localDb.testimonials.filter((t) => t.id !== id);
    if (this.localDb.testimonials.length !== before) {
      this.saveLocalDb();
      return true;
    }
    return false;
  }
  // ---- Blog Posts ----
  async listBlogPosts(includeUnpublished = false) {
    if (this.supabase) {
      try {
        const { data, error } = await this.supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
        if (error) throw error;
        const merged = mergeWithSeed(INITIAL_BLOG_POSTS, data, (b) => b.slug);
        return merged.filter((b) => includeUnpublished || b.published).sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
      } catch (err) {
        console.warn("Supabase blog posts unavailable, serving seed data:", err.message);
        return structuredClone(INITIAL_BLOG_POSTS).filter((b) => includeUnpublished || b.published).sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
      }
    }
    return this.localDb.blogPosts.filter((b) => includeUnpublished || b.published).sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
  }
  async getBlogPostBySlug(slug, includeUnpublished = false) {
    if (this.supabase) {
      try {
        let query = this.supabase.from("blog_posts").select("*").eq("slug", slug);
        if (!includeUnpublished) query = query.eq("published", true);
        const { data, error } = await query.maybeSingle();
        if (error) throw error;
        if (data) return data;
      } catch (err) {
        console.warn("Supabase blog lookup failed, checking seed data:", err.message);
      }
    }
    const localFound = this.localDb.blogPosts.find((b) => b.slug === slug && (includeUnpublished || b.published));
    if (localFound) return structuredClone(localFound);
    const seedFound = INITIAL_BLOG_POSTS.find((b) => b.slug === slug && (includeUnpublished || b.published));
    return seedFound ? structuredClone(seedFound) : null;
  }
  async createBlogPost(payload) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("blog_posts").insert(payload).select("*").single();
      if (error) throw new Error(error.code === "23505" ? "An article with this slug already exists." : "Failed to publish article.");
      return data;
    }
    if (this.localDb.blogPosts.some((b) => b.slug === payload.slug)) {
      throw new Error("An article with this slug already exists.");
    }
    const post = {
      ...payload,
      id: `blog-${crypto.randomUUID()}`,
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.localDb.blogPosts.unshift(post);
    this.saveLocalDb();
    return post;
  }
  async updateBlogPost(id, payload) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("blog_posts").update(payload).eq("id", id).select("*").maybeSingle();
      if (error) throw new Error("Failed to update article.");
      return data;
    }
    const idx = this.localDb.blogPosts.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    this.localDb.blogPosts[idx] = { ...this.localDb.blogPosts[idx], ...payload, id };
    this.saveLocalDb();
    return this.localDb.blogPosts[idx];
  }
  async deleteBlogPost(id) {
    if (this.supabase) {
      const { error } = await this.supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw new Error("Failed to delete article.");
      return true;
    }
    const before = this.localDb.blogPosts.length;
    this.localDb.blogPosts = this.localDb.blogPosts.filter((b) => b.id !== id);
    if (this.localDb.blogPosts.length !== before) {
      this.saveLocalDb();
      return true;
    }
    return false;
  }
  // ---- Enquiries ----
  async listEnquiries() {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("enquiries").select("*").order("created_at", { ascending: false });
      if (error) throw new Error("Unable to load enquiries.");
      return data || [];
    }
    return [...this.localDb.enquiries].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }
  async createEnquiry(payload) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("enquiries").insert({ ...payload, status: "new" }).select("*").single();
      if (error) throw new Error("Unable to submit your enquiry right now.");
      return data;
    }
    const item = {
      ...payload,
      id: `enq-${crypto.randomUUID()}`,
      status: "new",
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.localDb.enquiries.unshift(item);
    this.saveLocalDb();
    return item;
  }
  async updateEnquiryStatus(id, status) {
    if (this.supabase) {
      const { data, error } = await this.supabase.from("enquiries").update({ status }).eq("id", id).select("*").maybeSingle();
      if (error) throw new Error("Failed to update enquiry status.");
      return data;
    }
    const idx = this.localDb.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    this.localDb.enquiries[idx] = { ...this.localDb.enquiries[idx], status };
    this.saveLocalDb();
    return this.localDb.enquiries[idx];
  }
  async deleteEnquiry(id) {
    if (this.supabase) {
      const { error } = await this.supabase.from("enquiries").delete().eq("id", id);
      if (error) throw new Error("Failed to delete enquiry.");
      return true;
    }
    const before = this.localDb.enquiries.length;
    this.localDb.enquiries = this.localDb.enquiries.filter((e) => e.id !== id);
    if (this.localDb.enquiries.length !== before) {
      this.saveLocalDb();
      return true;
    }
    return false;
  }
  // ---- Media Upload (Supabase Storage or safe local uploads dir) ----
  async saveMedia(base64DataUrl, fileName) {
    const match = base64DataUrl.match(/^data:(image\/(?:jpeg|png|webp|avif));base64,(.+)$/);
    if (!match) {
      throw new Error("Only JPEG, PNG, WebP, or AVIF image uploads are permitted.");
    }
    const mime = match[1];
    const buffer = Buffer.from(match[2], "base64");
    if (buffer.length > 5 * 1024 * 1024) {
      throw new Error("Image exceeds the 5 MB upload limit.");
    }
    const extMap = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/avif": "avif"
    };
    const ext = extMap[mime] || "jpg";
    const safeBase = fileName.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").slice(0, 40) || "studio-image";
    const finalName = `${safeBase}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    if (this.supabase) {
      const { error } = await this.supabase.storage.from(this.storageBucket).upload(finalName, buffer, { contentType: mime, upsert: false });
      if (error) throw new Error("Failed to upload image to Supabase Storage.");
      const { data } = this.supabase.storage.from(this.storageBucket).getPublicUrl(finalName);
      return data.publicUrl;
    }
    const resolved = path.resolve(UPLOAD_DIR, finalName);
    if (!resolved.startsWith(UPLOAD_DIR + path.sep)) {
      throw new Error("Invalid upload path.");
    }
    fs.writeFileSync(resolved, buffer);
    return `/uploads/${finalName}`;
  }
  getUploadDir() {
    return UPLOAD_DIR;
  }
}
export {
  StudioStore
};

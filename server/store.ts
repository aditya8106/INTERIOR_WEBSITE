import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Project, Service, Testimonial, BlogPost, Enquiry } from '../src/types/index.ts';
import {
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_TESTIMONIALS,
  INITIAL_BLOG_POSTS,
  INITIAL_ENQUIRIES,
} from './seedData.ts';

interface AdminCredential {
  email: string;
  passwordHash: string;
  claimedAt: string;
}

interface LocalDatabase {
  adminCredential: AdminCredential | null;
  projects: Project[];
  services: Service[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
  enquiries: Enquiry[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'atelier-store.json');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

function createInitialDb(): LocalDatabase {
  return {
    adminCredential: null,
    projects: structuredClone(INITIAL_PROJECTS),
    services: structuredClone(INITIAL_SERVICES),
    testimonials: structuredClone(INITIAL_TESTIMONIALS),
    blogPosts: structuredClone(INITIAL_BLOG_POSTS),
    enquiries: structuredClone(INITIAL_ENQUIRIES),
  };
}

export class StudioStore {
  public readonly supabase: SupabaseClient | null;
  public readonly mode: 'supabase' | 'local';
  public readonly storageBucket: string;
  private localDb: LocalDatabase;

  constructor() {
    ensureDirs();
    const url = process.env.SUPABASE_URL?.trim() || '';
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || '';
    this.storageBucket = process.env.SUPABASE_STORAGE_BUCKET?.trim() || 'portfolio-media';

    if (url && serviceKey) {
      this.supabase = createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      this.mode = 'supabase';
    } else {
      this.supabase = null;
      this.mode = 'local';
    }

    this.localDb = this.loadLocalDb();
  }

  private loadLocalDb(): LocalDatabase {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf-8');
        const parsed = JSON.parse(raw) as Partial<LocalDatabase>;
        const loadedProjects = Array.isArray(parsed.projects)
          ? parsed.projects.map((p) => {
              const seedMatch = INITIAL_PROJECTS.find((sp) => sp.slug === p.slug);
              if (!seedMatch || !seedMatch.images) return p;
              const currentImgs = Array.isArray(p.images) ? [...p.images] : [];
              for (const seedImg of seedMatch.images) {
                if (!currentImgs.some((img) => img.image_url === seedImg.image_url)) {
                  currentImgs.push({
                    ...seedImg,
                    display_order: currentImgs.length,
                  });
                }
              }
              return { ...p, images: currentImgs };
            })
          : structuredClone(INITIAL_PROJECTS);

        return {
          adminCredential: parsed.adminCredential ?? null,
          projects: loadedProjects,
          services: Array.isArray(parsed.services) ? parsed.services : structuredClone(INITIAL_SERVICES),
          testimonials: Array.isArray(parsed.testimonials)
            ? parsed.testimonials
            : structuredClone(INITIAL_TESTIMONIALS),
          blogPosts: Array.isArray(parsed.blogPosts)
            ? parsed.blogPosts
            : structuredClone(INITIAL_BLOG_POSTS),
          enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : structuredClone(INITIAL_ENQUIRIES),
        };
      }
    } catch {
      // Fallback safely to seeded store if file is unreadable
    }
    const fresh = createInitialDb();
    this.saveLocalDb(fresh);
    return fresh;
  }

  private saveLocalDb(db: LocalDatabase = this.localDb): void {
    try {
      ensureDirs();
      const tmp = `${DATA_FILE}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf-8');
      fs.renameSync(tmp, DATA_FILE);
    } catch (err) {
      console.error('Failed to persist local studio data:', err);
    }
  }

  // ---- Admin Auth Credential (for lightweight mode / fallback) ----
  getLocalAdminCredential(): AdminCredential | null {
    return this.localDb.adminCredential;
  }

  setLocalAdminCredential(email: string, passwordHash: string): void {
    this.localDb.adminCredential = {
      email,
      passwordHash,
      claimedAt: new Date().toISOString(),
    };
    this.saveLocalDb();
  }

  // ---- Projects ----
  async listProjects(options?: { includeUnpublished?: boolean; category?: string; featured?: boolean }): Promise<Project[]> {
    if (this.supabase) {
      let query = this.supabase
        .from('projects')
        .select('*, images:project_images(id, image_url, caption, display_order)')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (!options?.includeUnpublished) query = query.eq('published', true);
      if (options?.category && options.category !== 'All') query = query.eq('category', options.category);
      if (options?.featured) query = query.eq('featured', true);

      const { data, error } = await query;
      if (error) throw new Error('Unable to load projects from database.');
      return (data || []).map((p: Project) => ({
        ...p,
        images: (p.images || []).sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)),
      }));
    }

    let items = [...this.localDb.projects];
    if (!options?.includeUnpublished) items = items.filter((p) => p.published);
    if (options?.category && options.category !== 'All') items = items.filter((p) => p.category === options.category);
    if (options?.featured) items = items.filter((p) => p.featured);
    return items.sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
  }

  async getProjectBySlug(slug: string, includeUnpublished = false): Promise<Project | null> {
    if (this.supabase) {
      let query = this.supabase
        .from('projects')
        .select('*, images:project_images(id, image_url, caption, display_order)')
        .eq('slug', slug);
      if (!includeUnpublished) query = query.eq('published', true);
      const { data, error } = await query.maybeSingle();
      if (error) throw new Error('Unable to load project details.');
      if (!data) return null;
      return {
        ...data,
        images: (data.images || []).sort((a: { display_order: number }, b: { display_order: number }) => (a.display_order ?? 0) - (b.display_order ?? 0)),
      };
    }

    const found = this.localDb.projects.find(
      (p) => p.slug === slug && (includeUnpublished || p.published)
    );
    return found ? structuredClone(found) : null;
  }

  async createProject(payload: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
    if (this.supabase) {
      const { images = [], ...projectFields } = payload;
      const { data, error } = await this.supabase
        .from('projects')
        .insert(projectFields)
        .select('*')
        .single();
      if (error) throw new Error(error.code === '23505' ? 'A project with this slug already exists.' : 'Failed to create project.');
      if (images.length > 0) {
        const rows = images.map((img, idx) => ({
          project_id: data.id,
          image_url: img.image_url,
          caption: img.caption || '',
          display_order: img.display_order ?? idx,
        }));
        await this.supabase.from('project_images').insert(rows);
      }
      const created = await this.getProjectBySlug(data.slug, true);
      return created || data;
    }

    if (this.localDb.projects.some((p) => p.slug === payload.slug)) {
      throw new Error('A project with this slug already exists.');
    }
    const maxOrder = this.localDb.projects.reduce((max, p) => Math.max(max, p.display_order ?? 0), 0);
    const queuedImages = (payload.images || []).map((img, idx) => ({
      id: img.id || `img-${crypto.randomUUID()}`,
      image_url: img.image_url,
      caption: img.caption || '',
      display_order: img.display_order ?? idx + 1,
    }));
    // Ensure cover image is also queued in the gallery list
    if (payload.cover_image && !queuedImages.some((img) => img.image_url === payload.cover_image)) {
      queuedImages.unshift({
        id: `img-${crypto.randomUUID()}`,
        image_url: payload.cover_image,
        caption: payload.summary || payload.title,
        display_order: 0,
      });
    }
    const newProject: Project = {
      ...payload,
      id: `proj-${crypto.randomUUID()}`,
      display_order: payload.display_order || maxOrder + 1,
      images: queuedImages,
      created_at: new Date().toISOString(),
    };
    this.localDb.projects.push(newProject);
    this.saveLocalDb();
    return newProject;
  }

  async updateProject(id: string, payload: Partial<Omit<Project, 'id' | 'created_at'>>): Promise<Project | null> {
    if (this.supabase) {
      const { images, ...projectFields } = payload;
      const { data, error } = await this.supabase
        .from('projects')
        .update(projectFields)
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw new Error('Failed to update project.');
      if (!data) return null;
      if (Array.isArray(images)) {
        await this.supabase.from('project_images').delete().eq('project_id', id);
        if (images.length > 0) {
          await this.supabase.from('project_images').insert(
            images.map((img, idx) => ({
              project_id: id,
              image_url: img.image_url,
              caption: img.caption || '',
              display_order: img.display_order ?? idx,
            }))
          );
        }
      }
      return (await this.getProjectBySlug(data.slug, true)) || data;
    }

    const idx = this.localDb.projects.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const current = this.localDb.projects[idx];
    const baseImages = Array.isArray(payload.images)
      ? payload.images.map((img, i) => ({
          id: img.id || `img-${crypto.randomUUID()}`,
          image_url: img.image_url,
          caption: img.caption || '',
          display_order: img.display_order ?? i,
        }))
      : [...(current.images || [])];

    // Queue newly uploaded cover image into gallery rather than dropping previous cover
    if (payload.cover_image && !baseImages.some((img) => img.image_url === payload.cover_image)) {
      baseImages.push({
        id: `img-${crypto.randomUUID()}`,
        image_url: payload.cover_image,
        caption: payload.summary || current.summary || current.title,
        display_order: baseImages.length,
      });
    }

    const updated: Project = {
      ...current,
      ...payload,
      id: current.id,
      created_at: current.created_at,
      images: baseImages,
    };
    this.localDb.projects[idx] = updated;
    this.saveLocalDb();
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    if (this.supabase) {
      const { error } = await this.supabase.from('projects').delete().eq('id', id);
      if (error) throw new Error('Failed to delete project.');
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
  async listServices(includeUnpublished = false): Promise<Service[]> {
    if (this.supabase) {
      let query = this.supabase.from('services').select('*').order('display_order', { ascending: true });
      if (!includeUnpublished) query = query.eq('published', true);
      const { data, error } = await query;
      if (error) throw new Error('Unable to load services.');
      return data || [];
    }
    return this.localDb.services
      .filter((s) => includeUnpublished || s.published)
      .sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
  }

  async createService(payload: Omit<Service, 'id'>): Promise<Service> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from('services').insert(payload).select('*').single();
      if (error) throw new Error('Failed to create service.');
      return data;
    }
    const item: Service = { ...payload, id: `svc-${crypto.randomUUID()}` };
    this.localDb.services.push(item);
    this.saveLocalDb();
    return item;
  }

  async updateService(id: string, payload: Partial<Omit<Service, 'id'>>): Promise<Service | null> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from('services').update(payload).eq('id', id).select('*').maybeSingle();
      if (error) throw new Error('Failed to update service.');
      return data;
    }
    const idx = this.localDb.services.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    this.localDb.services[idx] = { ...this.localDb.services[idx], ...payload, id };
    this.saveLocalDb();
    return this.localDb.services[idx];
  }

  async deleteService(id: string): Promise<boolean> {
    if (this.supabase) {
      const { error } = await this.supabase.from('services').delete().eq('id', id);
      if (error) throw new Error('Failed to delete service.');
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
  async listTestimonials(includeUnpublished = false): Promise<Testimonial[]> {
    if (this.supabase) {
      let query = this.supabase.from('testimonials').select('*').order('display_order', { ascending: true });
      if (!includeUnpublished) query = query.eq('published', true);
      const { data, error } = await query;
      if (error) throw new Error('Unable to load testimonials.');
      return data || [];
    }
    return this.localDb.testimonials
      .filter((t) => includeUnpublished || t.published)
      .sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
  }

  async createTestimonial(payload: Omit<Testimonial, 'id'>): Promise<Testimonial> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from('testimonials').insert(payload).select('*').single();
      if (error) throw new Error('Failed to create testimonial.');
      return data;
    }
    const item: Testimonial = { ...payload, id: `test-${crypto.randomUUID()}` };
    this.localDb.testimonials.push(item);
    this.saveLocalDb();
    return item;
  }

  async updateTestimonial(id: string, payload: Partial<Omit<Testimonial, 'id'>>): Promise<Testimonial | null> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from('testimonials').update(payload).eq('id', id).select('*').maybeSingle();
      if (error) throw new Error('Failed to update testimonial.');
      return data;
    }
    const idx = this.localDb.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    this.localDb.testimonials[idx] = { ...this.localDb.testimonials[idx], ...payload, id };
    this.saveLocalDb();
    return this.localDb.testimonials[idx];
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    if (this.supabase) {
      const { error } = await this.supabase.from('testimonials').delete().eq('id', id);
      if (error) throw new Error('Failed to delete testimonial.');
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
  async listBlogPosts(includeUnpublished = false): Promise<BlogPost[]> {
    if (this.supabase) {
      let query = this.supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
      if (!includeUnpublished) query = query.eq('published', true);
      const { data, error } = await query;
      if (error) throw new Error('Unable to load journal posts.');
      return data || [];
    }
    return this.localDb.blogPosts
      .filter((b) => includeUnpublished || b.published)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async getBlogPostBySlug(slug: string, includeUnpublished = false): Promise<BlogPost | null> {
    if (this.supabase) {
      let query = this.supabase.from('blog_posts').select('*').eq('slug', slug);
      if (!includeUnpublished) query = query.eq('published', true);
      const { data, error } = await query.maybeSingle();
      if (error) throw new Error('Unable to load article.');
      return data;
    }
    return this.localDb.blogPosts.find((b) => b.slug === slug && (includeUnpublished || b.published)) || null;
  }

  async createBlogPost(payload: Omit<BlogPost, 'id' | 'created_at'>): Promise<BlogPost> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from('blog_posts').insert(payload).select('*').single();
      if (error) throw new Error(error.code === '23505' ? 'An article with this slug already exists.' : 'Failed to publish article.');
      return data;
    }
    if (this.localDb.blogPosts.some((b) => b.slug === payload.slug)) {
      throw new Error('An article with this slug already exists.');
    }
    const post: BlogPost = {
      ...payload,
      id: `blog-${crypto.randomUUID()}`,
      created_at: new Date().toISOString(),
    };
    this.localDb.blogPosts.unshift(post);
    this.saveLocalDb();
    return post;
  }

  async updateBlogPost(id: string, payload: Partial<Omit<BlogPost, 'id' | 'created_at'>>): Promise<BlogPost | null> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from('blog_posts').update(payload).eq('id', id).select('*').maybeSingle();
      if (error) throw new Error('Failed to update article.');
      return data;
    }
    const idx = this.localDb.blogPosts.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    this.localDb.blogPosts[idx] = { ...this.localDb.blogPosts[idx], ...payload, id };
    this.saveLocalDb();
    return this.localDb.blogPosts[idx];
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    if (this.supabase) {
      const { error } = await this.supabase.from('blog_posts').delete().eq('id', id);
      if (error) throw new Error('Failed to delete article.');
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
  async listEnquiries(): Promise<Enquiry[]> {
    if (this.supabase) {
      const { data, error } = await this.supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw new Error('Unable to load enquiries.');
      return data || [];
    }
    return [...this.localDb.enquiries].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  async createEnquiry(payload: Omit<Enquiry, 'id' | 'status' | 'created_at'>): Promise<Enquiry> {
    if (this.supabase) {
      const { data, error } = await this.supabase
        .from('enquiries')
        .insert({ ...payload, status: 'new' })
        .select('*')
        .single();
      if (error) throw new Error('Unable to submit your enquiry right now.');
      return data;
    }
    const item: Enquiry = {
      ...payload,
      id: `enq-${crypto.randomUUID()}`,
      status: 'new',
      created_at: new Date().toISOString(),
    };
    this.localDb.enquiries.unshift(item);
    this.saveLocalDb();
    return item;
  }

  async updateEnquiryStatus(id: string, status: Enquiry['status']): Promise<Enquiry | null> {
    if (this.supabase) {
      const { data, error } = await this.supabase
        .from('enquiries')
        .update({ status })
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw new Error('Failed to update enquiry status.');
      return data;
    }
    const idx = this.localDb.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    this.localDb.enquiries[idx] = { ...this.localDb.enquiries[idx], status };
    this.saveLocalDb();
    return this.localDb.enquiries[idx];
  }

  async deleteEnquiry(id: string): Promise<boolean> {
    if (this.supabase) {
      const { error } = await this.supabase.from('enquiries').delete().eq('id', id);
      if (error) throw new Error('Failed to delete enquiry.');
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
  async saveMedia(base64DataUrl: string, fileName: string): Promise<string> {
    const match = base64DataUrl.match(/^data:(image\/(?:jpeg|png|webp|avif));base64,(.+)$/);
    if (!match) {
      throw new Error('Only JPEG, PNG, WebP, or AVIF image uploads are permitted.');
    }
    const mime = match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 5 * 1024 * 1024) {
      throw new Error('Image exceeds the 5 MB upload limit.');
    }

    const extMap: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'image/avif': 'avif',
    };
    const ext = extMap[mime] || 'jpg';
    const safeBase = fileName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 40) || 'studio-image';
    const finalName = `${safeBase}-${crypto.randomUUID().slice(0, 8)}.${ext}`;

    if (this.supabase) {
      const { error } = await this.supabase.storage
        .from(this.storageBucket)
        .upload(finalName, buffer, { contentType: mime, upsert: false });
      if (error) throw new Error('Failed to upload image to Supabase Storage.');
      const { data } = this.supabase.storage.from(this.storageBucket).getPublicUrl(finalName);
      return data.publicUrl;
    }

    const resolved = path.resolve(UPLOAD_DIR, finalName);
    if (!resolved.startsWith(UPLOAD_DIR + path.sep)) {
      throw new Error('Invalid upload path.');
    }
    fs.writeFileSync(resolved, buffer);
    return `/uploads/${finalName}`;
  }

  getUploadDir(): string {
    return UPLOAD_DIR;
  }
}

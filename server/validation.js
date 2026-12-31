import { z } from "zod";
const safeUrlSchema = z.string().trim().min(1, "Image URL is required").refine(
  (val) => {
    if (val.startsWith("/") && !val.startsWith("//")) return true;
    try {
      const parsed = new URL(val);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  },
  { message: "URL must be a valid relative path or http/https URL" }
);
const slugify = (text) => text.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || `item-${Date.now()}`;
const projectCategoryEnum = z.enum([
  "Luxury Residential",
  "Modern Apartments",
  "Villas",
  "Commercial Interiors",
  "Hospitality",
  "Bedroom Design",
  "Living Room Design",
  "Kitchen Design"
]);
const blogCategoryEnum = z.enum([
  "Design Trends",
  "Modern Homes",
  "Material Guides",
  "Space Planning",
  "Luxury Living"
]);
const enquiryStatusEnum = z.enum([
  "new",
  "in_review",
  "quoted",
  "completed",
  "archived"
]);
const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().max(180).optional(),
  category: projectCategoryEnum,
  location: z.string().trim().min(2).max(140),
  area_sqm: z.string().trim().max(60).optional().default(""),
  year: z.string().trim().max(12).optional().default("2025"),
  client_type: z.string().trim().max(100).optional().default("Private Residence"),
  summary: z.string().trim().max(400).optional().default(""),
  description: z.string().trim().min(10).max(5e3),
  design_approach: z.string().trim().max(3e3).optional().default(""),
  materials: z.array(z.string().trim().max(80)).optional().default([]),
  cover_image: safeUrlSchema,
  images: z.array(
    z.object({
      id: z.string().optional(),
      image_url: safeUrlSchema,
      caption: z.string().trim().max(240).optional().default(""),
      display_order: z.number().int().min(0).optional().default(0)
    })
  ).optional().default([]),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  display_order: z.number().int().min(0).optional().default(0)
});
const serviceSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z.string().trim().max(160).optional(),
  short_description: z.string().trim().max(320).optional().default(""),
  description: z.string().trim().min(10).max(3e3),
  deliverables: z.array(z.string().trim().max(120)).optional().default([]),
  image_url: safeUrlSchema,
  display_order: z.number().int().min(0).optional().default(0),
  published: z.boolean().optional().default(true)
});
const testimonialSchema = z.object({
  client_name: z.string().trim().min(2).max(120),
  client_role: z.string().trim().max(120).optional().default(""),
  location: z.string().trim().max(120).optional().default(""),
  project_type: z.string().trim().min(2).max(140),
  feedback: z.string().trim().min(10).max(1500),
  client_image: z.string().trim().optional().default(""),
  display_order: z.number().int().min(0).optional().default(0),
  published: z.boolean().optional().default(true)
});
const blogSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: z.string().trim().max(220).optional(),
  excerpt: z.string().trim().max(400).optional().default(""),
  content: z.string().trim().min(20).max(2e4),
  cover_image: safeUrlSchema,
  category: blogCategoryEnum,
  author: z.string().trim().max(100).optional().default("Atelier Verre Editorial"),
  read_time: z.string().trim().max(40).optional().default("5 min read"),
  published: z.boolean().optional().default(true)
});
const enquirySchema = z.object({
  client_name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z.string().trim().min(6, "Please enter a valid phone number").max(40),
  service_type: z.string().trim().min(2, "Please select a service").max(140),
  project_budget: z.string().trim().min(2, "Please select an approximate budget").max(100),
  project_location: z.string().trim().max(140).optional().default(""),
  message: z.string().trim().min(10, "Please share a brief overview of your project").max(4e3),
  // Anti-spam honeypot field — must be empty
  website: z.string().max(0).optional().default("")
});
const enquiryStatusUpdateSchema = z.object({
  status: enquiryStatusEnum
});
const loginSchema = z.object({
  email: z.string().trim().email().max(180).optional(),
  password: z.string().min(1, "Password is required").max(200)
});
const setupAdminSchema = z.object({
  email: z.string().trim().email("Valid email is required").max(180),
  password: z.string().min(8, "Password must be at least 8 characters").max(200)
});
export {
  blogCategoryEnum,
  blogSchema,
  enquirySchema,
  enquiryStatusEnum,
  enquiryStatusUpdateSchema,
  loginSchema,
  projectCategoryEnum,
  projectSchema,
  serviceSchema,
  setupAdminSchema,
  slugify,
  testimonialSchema
};

export type ProjectCategory =
  | 'Luxury Residential'
  | 'Modern Apartments'
  | 'Villas'
  | 'Commercial Interiors'
  | 'Hospitality'
  | 'Bedroom Design'
  | 'Living Room Design'
  | 'Kitchen Design';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Luxury Residential',
  'Modern Apartments',
  'Villas',
  'Commercial Interiors',
  'Hospitality',
  'Bedroom Design',
  'Living Room Design',
  'Kitchen Design',
];

export type BlogCategory =
  | 'Design Trends'
  | 'Modern Homes'
  | 'Material Guides'
  | 'Space Planning'
  | 'Luxury Living';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Design Trends',
  'Modern Homes',
  'Material Guides',
  'Space Planning',
  'Luxury Living',
];

export type EnquiryStatus = 'new' | 'in_review' | 'quoted' | 'completed' | 'archived';

export interface ProjectImage {
  id: string;
  project_id?: string;
  image_url: string;
  caption?: string;
  display_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string;
  area_sqm?: string;
  year?: string;
  client_type?: string;
  summary: string;
  description: string;
  design_approach?: string;
  materials?: string[];
  cover_image: string;
  images?: ProjectImage[];
  featured: boolean;
  published: boolean;
  display_order?: number;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug?: string;
  short_description: string;
  description: string;
  deliverables?: string[];
  image_url: string;
  display_order?: number;
  published: boolean;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_role?: string;
  location?: string;
  project_type: string;
  feedback: string;
  client_image?: string;
  display_order?: number;
  published: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category: BlogCategory;
  author: string;
  read_time: string;
  published: boolean;
  created_at: string;
}

export interface Enquiry {
  id: string;
  client_name: string;
  email: string;
  phone: string;
  service_type: string;
  project_budget: string;
  project_location?: string;
  message: string;
  status: EnquiryStatus;
  created_at: string;
}

export interface AuthStatus {
  mode: 'supabase' | 'local';
  hasConfiguredAdmin: boolean;
  requiresSetup: boolean;
  adminEmailHint: string;
  storageProvider: 'supabase' | 'local-json';
}

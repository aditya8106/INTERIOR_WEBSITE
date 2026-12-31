-- =============================================================================
-- Atelier Verre — Luxury Interior Design Studio
-- File: supabase/001_schema.sql
-- Purpose: Complete PostgreSQL schema with foreign keys, indexes, validation
--          constraints, updated_at triggers, and Row Level Security (RLS).
-- Run this file first in the Supabase SQL Editor.
-- =============================================================================

-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Helper trigger function to automatically maintain updated_at columns
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- -----------------------------------------------------------------------------
-- 1. ADMINS
-- Stores authorized studio administrators linked to Supabase Auth users.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(trim(name)) >= 2),
  email TEXT NOT NULL UNIQUE CHECK (position('@' IN email) > 1),
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_admins_updated_at
  BEFORE UPDATE ON public.admins
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Helper function used by RLS policies to verify whether current user is admin
CREATE OR REPLACE FUNCTION public.is_studio_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admins
    WHERE auth_user_id = auth.uid()
       OR lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- -----------------------------------------------------------------------------
-- 2. PROJECTS
-- Primary portfolio entries across Residential, Villas, Hospitality, etc.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 2),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  category TEXT NOT NULL CHECK (
    category IN (
      'Luxury Residential',
      'Modern Apartments',
      'Villas',
      'Commercial Interiors',
      'Hospitality',
      'Bedroom Design',
      'Living Room Design',
      'Kitchen Design'
    )
  ),
  location TEXT NOT NULL,
  area_sqm TEXT,
  year TEXT,
  client_type TEXT,
  summary TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  design_approach TEXT DEFAULT '',
  materials TEXT[] NOT NULL DEFAULT '{}',
  cover_image TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects (slug);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects (category);
CREATE INDEX IF NOT EXISTS idx_projects_featured_published ON public.projects (featured, published);
CREATE INDEX IF NOT EXISTS idx_projects_display_order ON public.projects (display_order ASC, created_at DESC);

CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 3. PROJECT IMAGES
-- Ordered gallery photography belonging to each portfolio project.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_images_project ON public.project_images (project_id, display_order ASC);

-- -----------------------------------------------------------------------------
-- 4. SERVICES
-- Studio interior architecture & turnkey capabilities.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 2),
  slug TEXT UNIQUE,
  short_description TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  deliverables TEXT[] NOT NULL DEFAULT '{}',
  image_url TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_published_order ON public.services (published, display_order ASC);

CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 5. TESTIMONIALS
-- Verified client reflections displayed in the editorial slider.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL CHECK (char_length(trim(client_name)) >= 2),
  client_role TEXT DEFAULT '',
  location TEXT DEFAULT '',
  project_type TEXT NOT NULL,
  feedback TEXT NOT NULL CHECK (char_length(trim(feedback)) >= 10),
  client_image TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_testimonials_published ON public.testimonials (published, display_order ASC);

CREATE TRIGGER trg_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 6. BLOG POSTS (JOURNAL)
-- Editorial design inspiration, trends, and material guides.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 3),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  category TEXT NOT NULL CHECK (
    category IN (
      'Design Trends',
      'Modern Homes',
      'Material Guides',
      'Space Planning',
      'Luxury Living'
    )
  ),
  author TEXT NOT NULL DEFAULT 'Atelier Verre Editorial',
  read_time TEXT NOT NULL DEFAULT '5 min read',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON public.blog_posts (slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON public.blog_posts (category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON public.blog_posts (published, created_at DESC);

CREATE TRIGGER trg_blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 7. ENQUIRIES
-- Private consultation & project briefs submitted through the Contact page.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL CHECK (char_length(trim(client_name)) >= 2),
  email TEXT NOT NULL CHECK (position('@' IN email) > 1),
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) >= 6),
  service_type TEXT NOT NULL,
  project_budget TEXT NOT NULL,
  project_location TEXT DEFAULT '',
  message TEXT NOT NULL CHECK (char_length(trim(message)) >= 10),
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'in_review', 'quoted', 'completed', 'archived')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries (status, created_at DESC);

CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================

ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- ADMINS: Only authenticated studio admins can read/manage admin records
CREATE POLICY "Admins can view admin records"
  ON public.admins FOR SELECT
  TO authenticated
  USING (public.is_studio_admin());

CREATE POLICY "Super admins can manage admin records"
  ON public.admins FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admins a
      WHERE a.auth_user_id = auth.uid() AND a.role = 'super_admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.admins a
      WHERE a.auth_user_id = auth.uid() AND a.role = 'super_admin'
    )
  );

-- PROJECTS: Public can read published projects; admins have full access
CREATE POLICY "Public can read published projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (published = TRUE OR public.is_studio_admin());

CREATE POLICY "Admins can insert projects"
  ON public.projects FOR INSERT
  TO authenticated
  WITH CHECK (public.is_studio_admin());

CREATE POLICY "Admins can update projects"
  ON public.projects FOR UPDATE
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

CREATE POLICY "Admins can delete projects"
  ON public.projects FOR DELETE
  TO authenticated
  USING (public.is_studio_admin());

-- PROJECT IMAGES: Public can read images of published projects; admins manage all
CREATE POLICY "Public can read published project images"
  ON public.project_images FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_images.project_id
        AND (p.published = TRUE OR public.is_studio_admin())
    )
  );

CREATE POLICY "Admins can insert project images"
  ON public.project_images FOR INSERT
  TO authenticated
  WITH CHECK (public.is_studio_admin());

CREATE POLICY "Admins can update project images"
  ON public.project_images FOR UPDATE
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

CREATE POLICY "Admins can delete project images"
  ON public.project_images FOR DELETE
  TO authenticated
  USING (public.is_studio_admin());

-- SERVICES: Public can read published services; admins manage all
CREATE POLICY "Public can read published services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (published = TRUE OR public.is_studio_admin());

CREATE POLICY "Admins can manage services"
  ON public.services FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- TESTIMONIALS: Public can read published testimonials; admins manage all
CREATE POLICY "Public can read published testimonials"
  ON public.testimonials FOR SELECT
  TO anon, authenticated
  USING (published = TRUE OR public.is_studio_admin());

CREATE POLICY "Admins can manage testimonials"
  ON public.testimonials FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- BLOG POSTS: Public can read published posts; admins manage all
CREATE POLICY "Public can read published blog posts"
  ON public.blog_posts FOR SELECT
  TO anon, authenticated
  USING (published = TRUE OR public.is_studio_admin());

CREATE POLICY "Admins can manage blog posts"
  ON public.blog_posts FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- ENQUIRIES: Anyone can submit a new enquiry; ONLY studio admins can read/update/delete
CREATE POLICY "Public can submit enquiries"
  ON public.enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new');

CREATE POLICY "Admins can view enquiries"
  ON public.enquiries FOR SELECT
  TO authenticated
  USING (public.is_studio_admin());

CREATE POLICY "Admins can update enquiries"
  ON public.enquiries FOR UPDATE
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

CREATE POLICY "Admins can delete enquiries"
  ON public.enquiries FOR DELETE
  TO authenticated
  USING (public.is_studio_admin());

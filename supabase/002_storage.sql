-- =============================================================================
-- Atelier Verre — Supabase Storage Bucket & Policies
-- File: supabase/002_storage.sql
-- Purpose: Creates the public-read 'portfolio-media' bucket with admin-only
--          write permissions for project galleries, blog covers, and portraits.
-- Run this second in the Supabase SQL Editor.
-- =============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  TRUE,
  10485760, -- 10 MB per image
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read access for all published portfolio photography
DROP POLICY IF EXISTS "Public read portfolio media" ON storage.objects;
CREATE POLICY "Public read portfolio media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-media');

-- Admin-only upload access
DROP POLICY IF EXISTS "Admins upload portfolio media" ON storage.objects;
CREATE POLICY "Admins upload portfolio media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'portfolio-media'
    AND public.is_studio_admin()
  );

-- Admin-only update access
DROP POLICY IF EXISTS "Admins update portfolio media" ON storage.objects;
CREATE POLICY "Admins update portfolio media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'portfolio-media'
    AND public.is_studio_admin()
  );

-- Admin-only delete access
DROP POLICY IF EXISTS "Admins delete portfolio media" ON storage.objects;
CREATE POLICY "Admins delete portfolio media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'portfolio-media'
    AND public.is_studio_admin()
  );

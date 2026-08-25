-- ============================================
-- dusiTool - Supabase Database Schema
-- Version: 2.2 - Full Cloud Synchronization
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- Table 1: resources
-- ============================================
CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL DEFAULT '/placeholder.svg',
  category TEXT NOT NULL DEFAULT 'Khác',
  target_link TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  clicks_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- Allow all operations for full synchronization
DROP POLICY IF EXISTS "Public can read active resources" ON resources;
DROP POLICY IF EXISTS "Service role full access on resources" ON resources;
DROP POLICY IF EXISTS "Allow all on resources" ON resources;

CREATE POLICY "Allow all on resources"
  ON resources FOR ALL
  USING (true)
  WITH CHECK (true);

-- Increment clicks RPC function
CREATE OR REPLACE FUNCTION increment_resource_clicks(target_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE resources
  SET clicks_count = clicks_count + 1
  WHERE id = target_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- Table 2: site_settings (Dynamic Configuration)
-- ============================================
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read site_settings" ON site_settings;
DROP POLICY IF EXISTS "Service role full access on site_settings" ON site_settings;
DROP POLICY IF EXISTS "Allow all on site_settings" ON site_settings;

CREATE POLICY "Allow all on site_settings"
  ON site_settings FOR ALL
  USING (true)
  WITH CHECK (true);

-- Insert default site settings
INSERT INTO site_settings (key, value)
VALUES 
  ('affiliate_link', 'https://s.shopee.vn/2VrBy0TTiM'),
  ('facebook_url', 'https://www.facebook.com/dusi146'),
  ('tiktok_url', 'https://www.tiktok.com/@dusitool'),
  ('email_contact', 'pdt.146@gmail.com')
ON CONFLICT (key) DO NOTHING;

-- ============================================
-- Storage Bucket for Thumbnails
-- ============================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('resource-thumbnails', 'resource-thumbnails', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read access on thumbnails" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated upload to thumbnails" ON storage.objects;
DROP POLICY IF EXISTS "Allow all access on thumbnails" ON storage.objects;

CREATE POLICY "Allow all access on thumbnails"
  ON storage.objects FOR ALL
  USING (bucket_id = 'resource-thumbnails')
  WITH CHECK (bucket_id = 'resource-thumbnails');

-- ============================================
-- dusiTool - Supabase Database Schema
-- Version: 2.1 - Enhanced Security & Dynamic Contact Settings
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

-- Public read policy (only active resources)
CREATE POLICY "Public can read active resources"
  ON resources FOR SELECT
  USING (is_active = true);

-- Service role full access
CREATE POLICY "Service role full access on resources"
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

-- Public can read settings
CREATE POLICY "Public can read site_settings"
  ON site_settings FOR SELECT
  USING (true);

-- Service role full access
CREATE POLICY "Service role full access on site_settings"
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

CREATE POLICY "Public read access on thumbnails"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'resource-thumbnails');

CREATE POLICY "Authenticated upload to thumbnails"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'resource-thumbnails');

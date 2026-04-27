-- ============================================================
-- Job Listings SaaS — Initial Schema
-- Run this in your Supabase SQL Editor or via "Run on Supabase"
-- ============================================================

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Listings table
CREATE TABLE IF NOT EXISTS listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  description TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  location TEXT,
  salary TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'filled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed default categories
INSERT INTO categories (name) VALUES
  ('Engineering'),
  ('Design'),
  ('Marketing'),
  ('Sales'),
  ('Finance'),
  ('Operations'),
  ('Customer Support'),
  ('HR'),
  ('Product'),
  ('Other')
ON CONFLICT (name) DO NOTHING;

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read access to categories
CREATE POLICY "categories_anon_select" ON categories
  FOR SELECT TO anon USING (true);

-- Allow anonymous full access to listings (no auth required per spec)
CREATE POLICY "listings_anon_select" ON listings
  FOR SELECT TO anon USING (true);

CREATE POLICY "listings_anon_insert" ON listings
  FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "listings_anon_update" ON listings
  FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "listings_anon_delete" ON listings
  FOR DELETE TO anon USING (true);

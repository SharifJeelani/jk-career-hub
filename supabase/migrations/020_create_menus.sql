-- file: supabase/migrations/020_create_menus.sql

CREATE TABLE menus (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location TEXT NOT NULL,
  label TEXT NOT NULL,
  icon TEXT,
  link_type TEXT,
  link_value TEXT,
  parent_id UUID REFERENCES menus(id),
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  badge_text TEXT,
  badge_color TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_menus_location ON menus(location);
CREATE INDEX idx_menus_parent_id ON menus(parent_id);

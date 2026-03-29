-- file: supabase/migrations/015_create_testimonials.sql

CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT,
  content TEXT NOT NULL,
  avatar_url TEXT,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_testimonials_is_featured ON testimonials(is_featured) WHERE is_featured = true;
CREATE INDEX idx_testimonials_is_active ON testimonials(is_active) WHERE is_active = true;

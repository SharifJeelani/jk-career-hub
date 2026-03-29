-- file: supabase/migrations/001_create_organizations.sql

CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  full_name TEXT,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('govt_board','university','central_govt','bank','military','entrance_body','private','board')),
  category TEXT,
  description TEXT,
  logo_url TEXT,
  cover_image_url TEXT,
  website TEXT,
  helpline_numbers JSONB DEFAULT '[]',
  email_contacts JSONB DEFAULT '[]',
  address TEXT,
  social_links JSONB DEFAULT '{}',
  meta_tags TEXT[],
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_organizations_slug ON organizations(slug);
CREATE INDEX idx_organizations_type ON organizations(type);
CREATE INDEX idx_organizations_is_featured ON organizations(is_featured) WHERE is_featured = true;
CREATE INDEX idx_organizations_is_active ON organizations(is_active) WHERE is_active = true;

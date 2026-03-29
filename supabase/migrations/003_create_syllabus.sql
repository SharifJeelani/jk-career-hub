-- file: supabase/migrations/003_create_syllabus.sql

CREATE TABLE syllabus (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE SET NULL,
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  subjects JSONB NOT NULL DEFAULT '[]',
  total_marks INTEGER,
  total_questions INTEGER,
  duration_minutes INTEGER,
  negative_marking JSONB,
  passing_marks JSONB,
  preparation_tips TEXT,
  important_notes TEXT,
  pdf_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_syllabus_post_id ON syllabus(post_id);
CREATE INDEX idx_syllabus_organization_id ON syllabus(organization_id);
CREATE INDEX idx_syllabus_slug ON syllabus(slug);

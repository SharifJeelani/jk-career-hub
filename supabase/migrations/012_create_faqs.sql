-- file: supabase/migrations/012_create_faqs.sql

CREATE TABLE faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE SET NULL,
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_faqs_post_id ON faqs(post_id);
CREATE INDEX idx_faqs_organization_id ON faqs(organization_id);
CREATE INDEX idx_faqs_category ON faqs(category);

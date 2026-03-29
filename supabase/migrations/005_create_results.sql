-- file: supabase/migrations/005_create_results.sql

CREATE TABLE results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE SET NULL,
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  result_type TEXT CHECK (result_type IN ('merit_list','shortlist','final','waiting','cut_off','score_card','provisional','revised')),
  result_date DATE,
  result_pdf_url TEXT,
  result_link TEXT,
  cut_off_marks JSONB,
  total_selected INTEGER,
  category_wise JSONB,
  next_stage TEXT,
  next_stage_date DATE,
  remarks TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_results_post_id ON results(post_id);
CREATE INDEX idx_results_organization_id ON results(organization_id);
CREATE INDEX idx_results_slug ON results(slug);
CREATE INDEX idx_results_result_date ON results(result_date DESC);

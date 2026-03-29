-- file: supabase/migrations/004_create_previous_papers.sql

CREATE TABLE previous_papers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE SET NULL,
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  year INTEGER,
  set_name TEXT,
  paper_type TEXT CHECK (paper_type IN ('question_paper','answer_key','solved_paper','model_paper')),
  pdf_url TEXT NOT NULL,
  solution_pdf_url TEXT,
  subject TEXT,
  tags TEXT[],
  download_count INTEGER DEFAULT 0,
  is_free BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_previous_papers_organization_id ON previous_papers(organization_id);
CREATE INDEX idx_previous_papers_post_id ON previous_papers(post_id);
CREATE INDEX idx_previous_papers_year ON previous_papers(year DESC);

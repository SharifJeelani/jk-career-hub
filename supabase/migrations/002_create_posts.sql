-- file: supabase/migrations/002_create_posts.sql

CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  short_description TEXT,
  post_type TEXT DEFAULT 'job' CHECK (post_type IN ('job','admission','entrance_exam','scholarship','result','form','datesheet','answer_key','admit_card','counselling','walkin','other')),
  status TEXT DEFAULT 'active' CHECK (status IN ('draft','active','closing_soon','closed','result_out','cancelled','upcoming')),
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('urgent','high','normal','low')),
  total_vacancies INTEGER,
  vacancy_breakdown JSONB,
  qualification TEXT,
  qualification_details JSONB,
  age_limit TEXT,
  age_limit_details JSONB,
  salary_range TEXT,
  pay_level TEXT,
  application_fee JSONB,
  programs_offered JSONB DEFAULT '[]',
  entrance_exam TEXT,
  seats_available JSONB,
  exam_pattern TEXT,
  exam_pattern_details JSONB,
  exam_date DATE,
  exam_shift_details JSONB,
  exam_centers TEXT[],
  admit_card_url TEXT,
  notification_date DATE,
  start_date DATE,
  last_date DATE,
  last_date_fee DATE,
  correction_window_start DATE,
  correction_window_end DATE,
  result_date DATE,
  interview_date DATE,
  counselling_dates JSONB,
  apply_link TEXT,
  notification_pdf TEXT,
  syllabus_pdf TEXT,
  admit_card_link TEXT,
  result_link TEXT,
  answer_key_link TEXT,
  cut_off_link TEXT,
  counselling_link TEXT,
  additional_links JSONB DEFAULT '[]',
  scholarship_amount TEXT,
  scholarship_details JSONB,
  income_limit TEXT,
  featured_image TEXT,
  gallery JSONB DEFAULT '[]',
  tags TEXT[],
  search_keywords TEXT,
  meta_title TEXT,
  meta_description TEXT,
  view_count INTEGER DEFAULT 0,
  save_count INTEGER DEFAULT 0,
  share_count INTEGER DEFAULT 0,
  apply_click_count INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  is_pinned BOOLEAN DEFAULT false,
  is_verified BOOLEAN DEFAULT true,
  published_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_posts_post_type ON posts(post_type);
CREATE INDEX idx_posts_status ON posts(status);
CREATE INDEX idx_posts_organization_id ON posts(organization_id);
CREATE INDEX idx_posts_last_date ON posts(last_date);
CREATE INDEX idx_posts_published_at ON posts(published_at DESC);
CREATE INDEX idx_posts_is_featured ON posts(is_featured) WHERE is_featured = true;
CREATE INDEX idx_posts_is_pinned ON posts(is_pinned) WHERE is_pinned = true;
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);

-- Full-text search index
ALTER TABLE posts ADD COLUMN fts tsvector
  GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(short_description, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(search_keywords, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(description, '')), 'C')
  ) STORED;

CREATE INDEX idx_posts_fts ON posts USING gin(fts);

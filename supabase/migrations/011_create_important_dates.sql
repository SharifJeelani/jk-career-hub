-- file: supabase/migrations/011_create_important_dates.sql

CREATE TABLE important_dates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  date_type TEXT,
  description TEXT,
  reminder_days INTEGER[] DEFAULT '{7,3,1}',
  is_tentative BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_important_dates_post_id ON important_dates(post_id);
CREATE INDEX idx_important_dates_date ON important_dates(date);

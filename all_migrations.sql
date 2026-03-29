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
-- file: supabase/migrations/006_create_notifications.sql

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type TEXT CHECK (type IN ('new_job','new_admission','result','deadline','admit_card','answer_key','general','promotion')),
  target TEXT DEFAULT 'all',
  target_segment JSONB,
  link_type TEXT,
  link_id UUID,
  link_url TEXT,
  image_url TEXT,
  priority TEXT DEFAULT 'normal',
  send_push BOOLEAN DEFAULT true,
  send_email BOOLEAN DEFAULT false,
  send_whatsapp BOOLEAN DEFAULT false,
  send_telegram BOOLEAN DEFAULT false,
  scheduled_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  delivered_count INTEGER DEFAULT 0,
  opened_count INTEGER DEFAULT 0,
  clicked_count INTEGER DEFAULT 0,
  is_sent BOOLEAN DEFAULT false,
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_is_sent ON notifications(is_sent);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
-- file: supabase/migrations/007_create_users.sql

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id TEXT UNIQUE,
  name TEXT,
  email TEXT,
  phone TEXT,
  avatar_url TEXT,
  district TEXT,
  qualification TEXT,
  date_of_birth DATE,
  gender TEXT,
  category TEXT,
  interested_orgs TEXT[],
  interested_categories TEXT[],
  interested_tags TEXT[],
  notification_preferences JSONB DEFAULT '{"push":true,"email":false,"whatsapp":false}',
  plan TEXT DEFAULT 'free',
  plan_expires_at TIMESTAMPTZ,
  saved_posts UUID[] DEFAULT '{}',
  applied_posts UUID[] DEFAULT '{}',
  fcm_tokens TEXT[] DEFAULT '{}',
  role TEXT DEFAULT 'user' CHECK (role IN ('user','admin','editor','moderator')),
  is_active BOOLEAN DEFAULT true,
  last_active_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_users_auth_id ON users(auth_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_district ON users(district);
-- file: supabase/migrations/008_create_pages.sql

CREATE TABLE pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  meta_title TEXT,
  meta_description TEXT,
  is_published BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  show_in_menu TEXT DEFAULT 'none',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_pages_slug ON pages(slug);
CREATE INDEX idx_pages_is_published ON pages(is_published) WHERE is_published = true;
-- file: supabase/migrations/009_create_banners.sql

CREATE TABLE banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  image_url TEXT NOT NULL,
  mobile_image_url TEXT,
  link_url TEXT,
  link_type TEXT,
  position TEXT DEFAULT 'home_top',
  display_order INTEGER DEFAULT 0,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  click_count INTEGER DEFAULT 0,
  impression_count INTEGER DEFAULT 0,
  is_sponsored BOOLEAN DEFAULT false,
  sponsor_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_banners_position ON banners(position);
CREATE INDEX idx_banners_is_active ON banners(is_active) WHERE is_active = true;
-- file: supabase/migrations/010_create_categories.sql

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  parent_id UUID REFERENCES categories(id),
  type TEXT,
  icon TEXT,
  color TEXT,
  description TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent_id ON categories(parent_id);
CREATE INDEX idx_categories_type ON categories(type);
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
-- file: supabase/migrations/013_create_contacts.sql

CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'general',
  related_post_id UUID REFERENCES posts(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'new',
  admin_notes TEXT,
  assigned_to UUID,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_contacts_status ON contacts(status);
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);
-- file: supabase/migrations/014_create_blog_posts.sql

CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  featured_image TEXT,
  author_id UUID REFERENCES users(id),
  category TEXT,
  tags TEXT[],
  related_posts UUID[],
  view_count INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_is_published ON blog_posts(is_published) WHERE is_published = true;
CREATE INDEX idx_blog_posts_published_at ON blog_posts(published_at DESC);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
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
-- file: supabase/migrations/016_create_app_settings.sql

CREATE TABLE app_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  category TEXT,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX idx_app_settings_key ON app_settings(key);
CREATE INDEX idx_app_settings_category ON app_settings(category);
-- file: supabase/migrations/017_create_analytics_events.sql

CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL,
  user_id UUID,
  post_id UUID,
  page_url TEXT,
  referrer TEXT,
  search_query TEXT,
  device TEXT,
  district TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_analytics_events_event_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_created_at ON analytics_events(created_at DESC);
CREATE INDEX idx_analytics_events_post_id ON analytics_events(post_id);
CREATE INDEX idx_analytics_events_user_id ON analytics_events(user_id);
-- file: supabase/migrations/018_create_subscriptions.sql

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  plan TEXT NOT NULL,
  amount DECIMAL NOT NULL,
  currency TEXT DEFAULT 'INR',
  payment_id TEXT,
  payment_method TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT true,
  auto_renew BOOLEAN DEFAULT false,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_is_active ON subscriptions(is_active) WHERE is_active = true;
CREATE INDEX idx_subscriptions_expires_at ON subscriptions(expires_at);
-- file: supabase/migrations/019_create_coaching_services.sql

CREATE TABLE coaching_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  description TEXT,
  price DECIMAL NOT NULL,
  discounted_price DECIMAL,
  category TEXT,
  features JSONB DEFAULT '[]',
  duration TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  booking_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_coaching_services_slug ON coaching_services(slug);
CREATE INDEX idx_coaching_services_is_active ON coaching_services(is_active) WHERE is_active = true;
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
-- file: supabase/migrations/021_create_rls_policies.sql

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE syllabus ENABLE ROW LEVEL SECURITY;
ALTER TABLE previous_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE important_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE coaching_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE menus ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ policies (anyone can read active content)
CREATE POLICY "Public read organizations" ON organizations FOR SELECT USING (is_active = true);
CREATE POLICY "Public read posts" ON posts FOR SELECT USING (status != 'draft');
CREATE POLICY "Public read syllabus" ON syllabus FOR SELECT USING (is_active = true);
CREATE POLICY "Public read previous_papers" ON previous_papers FOR SELECT USING (is_active = true);
CREATE POLICY "Public read results" ON results FOR SELECT USING (is_active = true);
CREATE POLICY "Public read pages" ON pages FOR SELECT USING (is_published = true);
CREATE POLICY "Public read banners" ON banners FOR SELECT USING (is_active = true);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (is_active = true);
CREATE POLICY "Public read important_dates" ON important_dates FOR SELECT USING (true);
CREATE POLICY "Public read faqs" ON faqs FOR SELECT USING (is_active = true);
CREATE POLICY "Public read blog_posts" ON blog_posts FOR SELECT USING (is_published = true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (is_active = true);
CREATE POLICY "Public read app_settings" ON app_settings FOR SELECT USING (true);
CREATE POLICY "Public read coaching_services" ON coaching_services FOR SELECT USING (is_active = true);
CREATE POLICY "Public read menus" ON menus FOR SELECT USING (is_active = true);

-- USER policies (authenticated users)
CREATE POLICY "Users read own data" ON users FOR SELECT USING (auth.uid()::text = auth_id);
CREATE POLICY "Users update own data" ON users FOR UPDATE USING (auth.uid()::text = auth_id);
CREATE POLICY "Users insert own data" ON users FOR INSERT WITH CHECK (auth.uid()::text = auth_id);

CREATE POLICY "Users read own notifications" ON notifications FOR SELECT USING (
  target = 'all' OR
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text)
);

CREATE POLICY "Users read own subscriptions" ON subscriptions FOR SELECT USING (
  EXISTS (SELECT 1 FROM users WHERE id = user_id AND auth_id = auth.uid()::text)
);

CREATE POLICY "Users insert contacts" ON contacts FOR INSERT WITH CHECK (true);

CREATE POLICY "Users insert analytics" ON analytics_events FOR INSERT WITH CHECK (true);

-- ADMIN policies (full access via service role — RLS bypassed)
-- These are for the admin panel using supabase admin client (service role key)
-- which bypasses RLS. Additional safety net policies:

CREATE POLICY "Admin full access organizations" ON organizations FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access posts" ON posts FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access syllabus" ON syllabus FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access previous_papers" ON previous_papers FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access results" ON results FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access notifications" ON notifications FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access users" ON users FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role = 'admin')
);

CREATE POLICY "Admin full access pages" ON pages FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access banners" ON banners FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access categories" ON categories FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access important_dates" ON important_dates FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access faqs" ON faqs FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access contacts" ON contacts FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor','moderator'))
);

CREATE POLICY "Admin full access blog_posts" ON blog_posts FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access testimonials" ON testimonials FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access app_settings" ON app_settings FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role = 'admin')
);

CREATE POLICY "Admin full access analytics" ON analytics_events FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access subscriptions" ON subscriptions FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role = 'admin')
);

CREATE POLICY "Admin full access coaching_services" ON coaching_services FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role IN ('admin','editor'))
);

CREATE POLICY "Admin full access menus" ON menus FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE auth_id = auth.uid()::text AND role = 'admin')
);
-- file: supabase/migrations/022_create_indexes.sql
-- Additional composite indexes for common queries

-- Posts by type + status (listing pages)
CREATE INDEX idx_posts_type_status ON posts(post_type, status);

-- Posts by org + type (organization pages)
CREATE INDEX idx_posts_org_type ON posts(organization_id, post_type);

-- Posts closing soon (sorted by last_date)
CREATE INDEX idx_posts_closing_soon ON posts(last_date ASC) WHERE status = 'active' AND last_date IS NOT NULL;

-- Featured posts
CREATE INDEX idx_posts_featured_active ON posts(published_at DESC) WHERE is_featured = true AND status = 'active';

-- Pinned posts
CREATE INDEX idx_posts_pinned ON posts(created_at DESC) WHERE is_pinned = true AND status = 'active';

-- Analytics aggregation
CREATE INDEX idx_analytics_type_date ON analytics_events(event_type, created_at);

-- Notifications scheduled
CREATE INDEX idx_notifications_scheduled ON notifications(scheduled_at) WHERE is_sent = false AND scheduled_at IS NOT NULL;
-- file: supabase/migrations/023_create_functions.sql

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_syllabus_updated_at BEFORE UPDATE ON syllabus FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pages_updated_at BEFORE UPDATE ON pages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Increment view count (RPC function to avoid race conditions)
CREATE OR REPLACE FUNCTION increment_view_count(post_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE posts SET view_count = view_count + 1 WHERE id = post_id;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Increment download count
CREATE OR REPLACE FUNCTION increment_download_count(paper_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE previous_papers SET download_count = download_count + 1 WHERE id = paper_id;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Toggle save post
CREATE OR REPLACE FUNCTION toggle_save_post(p_user_id UUID, p_post_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
  is_saved BOOLEAN;
BEGIN
  SELECT p_post_id = ANY(saved_posts) INTO is_saved FROM users WHERE id = p_user_id;

  IF is_saved THEN
    UPDATE users SET saved_posts = array_remove(saved_posts, p_post_id) WHERE id = p_user_id;
    UPDATE posts SET save_count = GREATEST(save_count - 1, 0) WHERE id = p_post_id;
    RETURN false;
  ELSE
    UPDATE users SET saved_posts = array_append(saved_posts, p_post_id) WHERE id = p_user_id;
    UPDATE posts SET save_count = save_count + 1 WHERE id = p_post_id;
    RETURN true;
  END IF;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Full-text search function
CREATE OR REPLACE FUNCTION search_posts(search_query TEXT, p_limit INTEGER DEFAULT 20, p_offset INTEGER DEFAULT 0)
RETURNS TABLE (
  id UUID,
  title TEXT,
  slug TEXT,
  short_description TEXT,
  post_type TEXT,
  status TEXT,
  organization_name TEXT,
  last_date DATE,
  featured_image TEXT,
  rank REAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.title,
    p.slug,
    p.short_description,
    p.post_type,
    p.status,
    o.name as organization_name,
    p.last_date,
    p.featured_image,
    ts_rank(p.fts, websearch_to_tsquery('english', search_query)) as rank
  FROM posts p
  LEFT JOIN organizations o ON p.organization_id = o.id
  WHERE p.fts @@ websearch_to_tsquery('english', search_query)
    AND p.status != 'draft'
  ORDER BY rank DESC, p.published_at DESC NULLS LAST
  LIMIT p_limit
  OFFSET p_offset;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Get post stats for admin dashboard
CREATE OR REPLACE FUNCTION get_dashboard_stats()
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'total_posts', (SELECT count(*) FROM posts),
    'active_posts', (SELECT count(*) FROM posts WHERE status = 'active'),
    'total_organizations', (SELECT count(*) FROM organizations WHERE is_active = true),
    'total_users', (SELECT count(*) FROM users WHERE is_active = true),
    'total_views', (SELECT COALESCE(sum(view_count), 0) FROM posts),
    'posts_this_month', (SELECT count(*) FROM posts WHERE created_at >= date_trunc('month', now())),
    'users_this_month', (SELECT count(*) FROM users WHERE created_at >= date_trunc('month', now())),
    'closing_soon', (SELECT count(*) FROM posts WHERE status = 'active' AND last_date BETWEEN now() AND now() + interval '7 days')
  ) INTO result;
  RETURN result;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Auto-close expired posts
CREATE OR REPLACE FUNCTION auto_close_expired_posts()
RETURNS INTEGER AS $$
DECLARE
  closed_count INTEGER;
BEGIN
  UPDATE posts
  SET status = 'closed'
  WHERE status = 'active'
    AND last_date IS NOT NULL
    AND last_date < CURRENT_DATE;

  GET DIAGNOSTICS closed_count = ROW_COUNT;

  -- Mark posts as closing_soon if deadline within 3 days
  UPDATE posts
  SET status = 'closing_soon'
  WHERE status = 'active'
    AND last_date IS NOT NULL
    AND last_date BETWEEN CURRENT_DATE AND CURRENT_DATE + interval '3 days';

  RETURN closed_count;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Handle new auth user — auto-create users record
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (auth_id, email, name, avatar_url)
  VALUES (
    NEW.id::text,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (auth_id) DO UPDATE SET
    email = EXCLUDED.email,
    name = COALESCE(EXCLUDED.name, users.name),
    avatar_url = COALESCE(EXCLUDED.avatar_url, users.avatar_url),
    last_active_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Trigger on auth.users insert
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
-- file: supabase/migrations/024_seed_data.sql

-- Essential app_settings
INSERT INTO app_settings (key, value, category, description) VALUES
('site_name', '"JK Career Hub"', 'general', 'Site name displayed everywhere'),
('site_tagline', '"Jobs · Admissions · Exams · Everything J&K"', 'general', 'Site tagline'),
('site_logo', '"/logo.png"', 'general', 'Site logo URL'),
('whatsapp_number', '"+919999999999"', 'contact', 'WhatsApp support number'),
('telegram_channel', '"https://t.me/jkcareerhub"', 'contact', 'Telegram channel link'),
('social_links', '{"whatsapp":"","telegram":"","youtube":"","instagram":"","twitter":""}', 'social', 'Social media links'),
('seo_defaults', '{"title_suffix":"| JK Career Hub","default_description":"J&K''s #1 platform for government jobs, university admissions, entrance exams, scholarships & career guidance.","default_og_image":"/og-image.png"}', 'seo', 'Default SEO settings'),
('theme', '{"primary":"#6366f1","secondary":"#06b6d4","accent":"#22c55e","dark_mode":true,"font":"Inter","radius":"12px"}', 'theme', 'Theme/appearance settings'),
('features', '{"show_blog":true,"show_scholarships":true,"show_testimonials":true,"show_services":true,"enable_premium":false,"enable_ads":false,"show_popup":false,"maintenance_mode":false}', 'features', 'Feature flags'),
('home_sections', '[{"type":"banner_carousel","enabled":true,"order":1},{"type":"stats_strip","enabled":true,"order":2},{"type":"org_grid","enabled":true,"order":3,"title":"J&K Government Jobs","filter":{"type":"govt_board"}},{"type":"latest_posts","enabled":true,"order":4,"title":"Latest Notifications","limit":6},{"type":"closing_soon","enabled":true,"order":5,"limit":4},{"type":"org_grid","enabled":true,"order":6,"title":"Universities & Admissions","filter":{"type":"university"}},{"type":"entrance_exams","enabled":true,"order":7},{"type":"results_strip","enabled":true,"order":8},{"type":"scholarship_spotlight","enabled":true,"order":9},{"type":"blog_highlights","enabled":true,"order":10,"limit":3},{"type":"testimonials","enabled":true,"order":11}]', 'home', 'Home page section configuration'),
('premium_pricing', '{"monthly":99,"quarterly":249,"yearly":799,"features":["Ad-free experience","Priority notifications","Solved papers access","Career counselling discount"]}', 'monetization', 'Premium subscription pricing'),
('popup_announcement', '{"enabled":false,"title":"","body":"","link":"","image":""}', 'general', 'Popup announcement config'),
('notification_settings', '{"auto_notify_new_post":true,"deadline_reminder_days":[7,3,1],"auto_close_expired":true,"daily_digest_enabled":false}', 'notifications', 'Notification automation settings');

-- Seed organizations
INSERT INTO organizations (name, full_name, slug, type, category, website, is_featured, display_order, helpline_numbers) VALUES
('JKSSB', 'Jammu & Kashmir Services Selection Board', 'jkssb', 'govt_board', 'j&k_state', 'https://jkssb.nic.in', true, 1, '[{"label":"Helpline","number":"0194-2506088"}]'),
('JKPSC', 'J&K Public Service Commission', 'jkpsc', 'govt_board', 'j&k_state', 'https://jkpsc.nic.in', true, 2, '[{"label":"Office","number":"0194-2472056"}]'),
('JK Police', 'Jammu & Kashmir Police', 'jk-police', 'govt_board', 'j&k_state', 'https://jkpolice.gov.in', true, 3, '[]'),
('JK Bank', 'Jammu & Kashmir Bank Ltd', 'jk-bank', 'bank', 'j&k_state', 'https://jkbank.com', true, 4, '[]'),
('KPDCL', 'Kashmir Power Distribution Corporation Ltd', 'kpdcl', 'govt_board', 'j&k_state', 'https://jkpdd.nic.in', false, 5, '[]'),
('Health Dept', 'J&K Health & Medical Education Department', 'health-dept', 'govt_board', 'j&k_state', 'https://jkhealth.org', false, 6, '[]'),
('Education Dept', 'J&K School Education Department', 'education-dept', 'govt_board', 'j&k_state', 'https://jkeducation.gov.in', false, 7, '[]'),
('Kashmir University', 'University of Kashmir', 'kashmir-university', 'university', 'university', 'https://kashmiruniversity.net', true, 10, '[{"label":"Admissions","number":"0194-2272096"}]'),
('Central University Kashmir', 'Central University of Kashmir', 'cuk', 'university', 'university', 'https://cukashmir.ac.in', true, 11, '[{"label":"Office","number":"01933-247252"}]'),
('NIT Srinagar', 'National Institute of Technology Srinagar', 'nit-srinagar', 'university', 'university', 'https://nitsri.ac.in', true, 12, '[{"label":"Office","number":"0194-2422032"}]'),
('IUST', 'Islamic University of Science & Technology', 'iust', 'university', 'university', 'https://iust.ac.in', true, 13, '[]'),
('SKUAST-K', 'Sher-e-Kashmir University of Agricultural Sciences & Technology', 'skuast-k', 'university', 'university', 'https://skuastkashmir.ac.in', true, 14, '[]'),
('BGSB University', 'Baba Ghulam Shah Badshah University', 'bgsbu', 'university', 'university', 'https://bgsbu.ac.in', false, 15, '[]'),
('IIM Jammu', 'Indian Institute of Management Jammu', 'iim-jammu', 'university', 'university', 'https://iimj.ac.in', false, 16, '[]'),
('JKBOSE', 'J&K Board of School Education', 'jkbose', 'board', 'j&k_state', 'https://jkbose.nic.in', true, 17, '[{"label":"Office","number":"0194-2490793"}]'),
('JAKBOPEE', 'J&K Board of Professional Entrance Examinations', 'jakbopee', 'entrance_body', 'j&k_state', 'https://jakbopee.org', true, 18, '[]'),
('SSC', 'Staff Selection Commission', 'ssc', 'central_govt', 'central', 'https://ssc.nic.in', true, 20, '[]'),
('RRB', 'Railway Recruitment Board', 'rrb', 'central_govt', 'central', 'https://rrbonlineexam.in', false, 21, '[]'),
('Indian Army', 'Indian Army Recruitment', 'indian-army', 'military', 'central', 'https://joinindianarmy.nic.in', false, 22, '[]'),
('IBPS', 'Institute of Banking Personnel Selection', 'ibps', 'central_govt', 'central', 'https://ibps.in', false, 23, '[]'),
('NTA', 'National Testing Agency', 'nta', 'entrance_body', 'central', 'https://nta.ac.in', true, 24, '[]'),
('UPSC', 'Union Public Service Commission', 'upsc', 'central_govt', 'central', 'https://upsc.gov.in', true, 25, '[]');

-- Seed categories
INSERT INTO categories (name, slug, type, icon, color, display_order) VALUES
('Government Jobs', 'government-jobs', 'post', 'Briefcase', '#6366f1', 1),
('Bank Jobs', 'bank-jobs', 'post', 'Landmark', '#06b6d4', 2),
('Teaching Jobs', 'teaching-jobs', 'post', 'GraduationCap', '#22c55e', 3),
('Defence Jobs', 'defence-jobs', 'post', 'Shield', '#ef4444', 4),
('Engineering', 'engineering', 'admission', 'Wrench', '#f59e0b', 5),
('Medical', 'medical', 'admission', 'Heart', '#ec4899', 6),
('Management', 'management', 'admission', 'BarChart', '#8b5cf6', 7),
('Science', 'science', 'admission', 'Atom', '#14b8a6', 8),
('Arts & Humanities', 'arts-humanities', 'admission', 'Palette', '#f97316', 9),
('Law', 'law', 'admission', 'Scale', '#64748b', 10);

-- Seed menus
INSERT INTO menus (location, label, icon, link_type, link_value, display_order) VALUES
('header', 'Jobs', 'Briefcase', 'internal', '/jobs', 1),
('header', 'Admissions', 'GraduationCap', 'internal', '/admissions', 2),
('header', 'Entrance Exams', 'FileText', 'internal', '/entrance-exams', 3),
('header', 'Results', 'Trophy', 'internal', '/results', 4),
('header', 'Scholarships', 'Award', 'internal', '/scholarships', 5),
('mobile_bottom', 'Home', 'Home', 'internal', '/', 1),
('mobile_bottom', 'Jobs', 'Briefcase', 'internal', '/jobs', 2),
('mobile_bottom', 'Search', 'Search', 'internal', '/search', 3),
('mobile_bottom', 'Saved', 'Bookmark', 'internal', '/dashboard/saved', 4),
('mobile_bottom', 'Menu', 'Menu', 'internal', '#menu', 5),
('footer_links', 'About Us', 'Info', 'internal', '/about', 1),
('footer_links', 'Contact', 'Phone', 'internal', '/contact', 2),
('footer_links', 'Terms of Service', 'FileText', 'internal', '/terms', 3),
('footer_links', 'Privacy Policy', 'Shield', 'internal', '/privacy', 4),
('footer_links', 'Disclaimer', 'AlertCircle', 'internal', '/disclaimer', 5);
-- file: supabase/migrations/025_create_views.sql

-- View: active posts with organization info
CREATE OR REPLACE VIEW posts_with_org AS
SELECT
  p.*,
  o.name as org_name,
  o.slug as org_slug,
  o.logo_url as org_logo,
  o.type as org_type
FROM posts p
LEFT JOIN organizations o ON p.organization_id = o.id;

-- View: latest active posts
CREATE OR REPLACE VIEW latest_posts AS
SELECT * FROM posts_with_org
WHERE status IN ('active', 'closing_soon')
ORDER BY
  is_pinned DESC,
  CASE priority
    WHEN 'urgent' THEN 1
    WHEN 'high' THEN 2
    WHEN 'normal' THEN 3
    WHEN 'low' THEN 4
  END,
  published_at DESC NULLS LAST,
  created_at DESC;

-- View: closing soon posts
CREATE OR REPLACE VIEW closing_soon_posts AS
SELECT * FROM posts_with_org
WHERE status IN ('active', 'closing_soon')
  AND last_date IS NOT NULL
  AND last_date >= CURRENT_DATE
ORDER BY last_date ASC;

-- View: featured organizations
CREATE OR REPLACE VIEW featured_organizations AS
SELECT * FROM organizations
WHERE is_featured = true AND is_active = true
ORDER BY display_order ASC;

-- View: daily analytics summary
CREATE OR REPLACE VIEW daily_analytics AS
SELECT
  date_trunc('day', created_at)::date as date,
  event_type,
  count(*) as event_count,
  count(DISTINCT user_id) as unique_users
FROM analytics_events
GROUP BY date_trunc('day', created_at)::date, event_type
ORDER BY date DESC;

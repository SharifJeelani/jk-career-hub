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

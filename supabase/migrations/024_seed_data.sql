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

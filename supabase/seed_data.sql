-- =============================================================================
-- JK Career Hub - Comprehensive Seed Data
-- =============================================================================
-- This file is idempotent (re-runnable) thanks to ON CONFLICT clauses.
-- Run after all migrations have been applied.
-- =============================================================================

BEGIN;

-- =============================================================================
-- 1. SUPER ADMIN USERS
-- =============================================================================

INSERT INTO users (id, auth_id, email, name, phone, role, is_active, created_at, updated_at)
VALUES
  (gen_random_uuid(), NULL, 'admin@jkcareerhub.com', 'Super Admin', '+919876543210', 'admin', true, NOW(), NOW()),
  (gen_random_uuid(), NULL, 'mehak@jkcareerhub.com', 'Mehak Jan', '+919876543211', 'admin', true, NOW(), NOW()),
  (gen_random_uuid(), NULL, 'sharif@jkcareerhub.com', 'Sharif Jeelani', '+919876543212', 'admin', true, NOW(), NOW())
ON CONFLICT DO NOTHING;


-- =============================================================================
-- 2. ORGANIZATIONS (17 real J&K organizations)
-- =============================================================================

INSERT INTO organizations (name, full_name, slug, type, category, description, website, is_featured, display_order, helpline_numbers, email_contacts, meta_tags) VALUES

-- Government Boards
('JKSSB', 'Jammu & Kashmir Services Selection Board', 'jkssb', 'govt_board', 'j&k_state',
 'The primary recruitment body for Class IV and non-gazetted posts in J&K government departments. JKSSB conducts written exams, skill tests, and document verification for thousands of vacancies annually.',
 'https://jkssb.nic.in', true, 1,
 '[{"label":"Helpline","number":"0194-2506088"},{"label":"Jammu Office","number":"0191-2566528"}]',
 '[{"label":"General","email":"ssikishore@gmail.com"}]',
 ARRAY['jkssb', 'recruitment', 'government jobs', 'j&k jobs']),

('JKPSC', 'Jammu & Kashmir Public Service Commission', 'jkpsc', 'govt_board', 'j&k_state',
 'The J&K Public Service Commission conducts competitive examinations for recruitment to gazetted posts in various government departments including KAS, Medical Officers, and other Group A/B posts.',
 'https://jkpsc.nic.in', true, 2,
 '[{"label":"Office","number":"0194-2472056"},{"label":"Fax","number":"0194-2472058"}]',
 '[{"label":"Secretary","email":"jkpsc-secy@nic.in"}]',
 ARRAY['jkpsc', 'kas', 'gazetted posts', 'civil services']),

('J&K Police', 'Jammu & Kashmir Police', 'jk-police', 'govt_board', 'j&k_state',
 'The Jammu & Kashmir Police recruitment wing handles hiring for Constable, Sub-Inspector, and other uniformed positions in J&K Police, Armed Police, and related units.',
 'https://jkpolice.gov.in', true, 3,
 '[{"label":"PHQ","number":"0194-2477261"}]',
 '[]',
 ARRAY['jk police', 'constable', 'sub inspector', 'police recruitment']),

('JKBOSE', 'J&K Board of School Education', 'jkbose', 'board', 'j&k_state',
 'The J&K Board of School Education conducts Class 10th and 12th examinations, publishes results, date sheets, and manages the school education examination system across Jammu & Kashmir.',
 'https://jkbose.nic.in', true, 4,
 '[{"label":"Office","number":"0194-2490793"},{"label":"Jammu","number":"0191-2585766"}]',
 '[{"label":"Info","email":"jkbose@nic.in"}]',
 ARRAY['jkbose', 'board exams', '10th result', '12th result', 'date sheet']),

('JAKBOPEE', 'J&K Board of Professional Entrance Examinations', 'jakbopee', 'entrance_body', 'j&k_state',
 'JAKBOPEE conducts entrance examinations for admission to professional courses including Engineering, Medical (NEET counselling), MBA, MCA, and other programs in J&K institutions.',
 'https://jakbopee.org', true, 5,
 '[{"label":"Office","number":"0194-2433590"}]',
 '[{"label":"Info","email":"jakbopee@gmail.com"}]',
 ARRAY['jakbopee', 'jkcet', 'entrance exam', 'counselling', 'engineering admission']),

-- Universities
('University of Kashmir', 'University of Kashmir, Srinagar', 'kashmir-university', 'university', 'university',
 'Established in 1948, the University of Kashmir is a premier institution offering undergraduate, postgraduate, and doctoral programs across multiple disciplines. Located at Hazratbal, Srinagar.',
 'https://kashmiruniversity.net', true, 10,
 '[{"label":"Admissions","number":"0194-2272096"},{"label":"PBX","number":"0194-2272064"}]',
 '[{"label":"Registrar","email":"registrar@kashmiruniversity.net"}]',
 ARRAY['kashmir university', 'ku', 'srinagar', 'admissions', 'university']),

('University of Jammu', 'University of Jammu', 'jammu-university', 'university', 'university',
 'The University of Jammu is a state university established in 1969, offering a wide range of programs in Sciences, Arts, Commerce, Law, and Professional courses. Located in Jammu city.',
 'https://jammuuniversity.ac.in', true, 11,
 '[{"label":"Office","number":"0191-2459371"},{"label":"Admissions","number":"0191-2457926"}]',
 '[{"label":"Registrar","email":"registrar@jammuuniversity.in"}]',
 ARRAY['jammu university', 'ju', 'jammu', 'admissions']),

('SKUAST-K', 'Sher-e-Kashmir University of Agricultural Sciences & Technology of Kashmir', 'skuast-k', 'university', 'university',
 'SKUAST-K is a premier agricultural university in Shalimar, Srinagar, offering B.Sc Agriculture, B.Tech Food Technology, BVSc, and various postgraduate programs in agricultural sciences.',
 'https://skuastkashmir.ac.in', true, 12,
 '[{"label":"Office","number":"0194-2462159"}]',
 '[{"label":"Info","email":"info@skuastkashmir.ac.in"}]',
 ARRAY['skuast', 'agriculture', 'veterinary', 'food technology']),

('SKUAST-J', 'Sher-e-Kashmir University of Agricultural Sciences & Technology of Jammu', 'skuast-j', 'university', 'university',
 'SKUAST-Jammu is a leading agricultural university located in Chatha, Jammu, offering undergraduate and postgraduate programs in agriculture, horticulture, and veterinary sciences.',
 'https://skuast.org', false, 13,
 '[{"label":"Office","number":"0191-2262134"}]',
 '[]',
 ARRAY['skuast jammu', 'agriculture', 'horticulture']),

('IUST', 'Islamic University of Science & Technology', 'iust', 'university', 'university',
 'IUST Awantipora is a state university in Pulwama offering programs in Engineering, Management, Sciences, and Social Sciences. Known for its modern campus and industry-aligned curriculum.',
 'https://iust.ac.in', true, 14,
 '[{"label":"Office","number":"01933-247252"},{"label":"Admissions","number":"01933-247954"}]',
 '[{"label":"Info","email":"info@iust.ac.in"}]',
 ARRAY['iust', 'awantipora', 'engineering', 'management']),

('Central University of Kashmir', 'Central University of Kashmir', 'central-university-kashmir', 'university', 'university',
 'CUK is a central university established by an Act of Parliament in 2009. Located in Ganderbal, it offers programs in Sciences, Social Sciences, Languages, and Management with emphasis on research.',
 'https://cukashmir.ac.in', true, 15,
 '[{"label":"Office","number":"0194-2464510"}]',
 '[{"label":"Info","email":"info@cukashmir.ac.in"}]',
 ARRAY['cuk', 'central university', 'ganderbal']),

('BGSBU', 'Baba Ghulam Shah Badshah University', 'bgsbu', 'university', 'university',
 'BGSBU Rajouri is a state university offering undergraduate, postgraduate, and research programs in Sciences, Engineering, Humanities, and Professional courses. Serves the Pir Panjal region.',
 'https://bgsbu.ac.in', false, 16,
 '[{"label":"Office","number":"01962-241188"}]',
 '[{"label":"Info","email":"info@bgsbu.ac.in"}]',
 ARRAY['bgsbu', 'rajouri', 'pir panjal']),

('NIT Srinagar', 'National Institute of Technology Srinagar', 'nit-srinagar', 'university', 'university',
 'NIT Srinagar is a premier Institute of National Importance offering B.Tech, M.Tech, MBA, and Ph.D programs in various branches of engineering and technology. Admissions through JEE Main / GATE.',
 'https://nitsri.ac.in', true, 17,
 '[{"label":"Office","number":"0194-2422032"},{"label":"Admissions","number":"0194-2420475"}]',
 '[{"label":"Info","email":"info@nitsri.ac.in"}]',
 ARRAY['nit srinagar', 'engineering', 'jee main', 'btech']),

('IIT Jammu', 'Indian Institute of Technology Jammu', 'iit-jammu', 'university', 'university',
 'IIT Jammu is an Institute of National Importance established in 2016. It offers B.Tech, M.Tech, M.Sc, and Ph.D programs with state-of-the-art infrastructure and research facilities.',
 'https://iitjammu.ac.in', true, 18,
 '[{"label":"Office","number":"0191-2570601"}]',
 '[{"label":"Info","email":"office@iitjammu.ac.in"}]',
 ARRAY['iit jammu', 'engineering', 'jee advanced', 'btech']),

('Cluster University Srinagar', 'Cluster University of Srinagar', 'cluster-university-srinagar', 'university', 'university',
 'Cluster University of Srinagar was established in 2016 by clustering premier degree colleges of Srinagar. It offers undergraduate and postgraduate programs with a focus on quality education.',
 'https://cusrinagar.edu.in', false, 19,
 '[{"label":"Office","number":"0194-2311654"}]',
 '[]',
 ARRAY['cluster university', 'srinagar', 'degree college']),

('SMVDU', 'Shri Mata Vaishno Devi University', 'smvdu', 'university', 'university',
 'SMVDU Katra is a state university established in 1999. It offers programs in Engineering, Sciences, Management, Philosophy, and Languages. Located near the holy shrine of Mata Vaishno Devi.',
 'https://smvdu.ac.in', false, 20,
 '[{"label":"Office","number":"01991-285524"}]',
 '[{"label":"Info","email":"info@smvdu.ac.in"}]',
 ARRAY['smvdu', 'katra', 'engineering', 'management']),

-- Bank and Others
('J&K Bank', 'Jammu & Kashmir Bank Ltd', 'jk-bank', 'bank', 'j&k_state',
 'J&K Bank is a leading private sector bank headquartered in Srinagar. It regularly recruits Probationary Officers, Banking Associates, and Specialist Officers through competitive examinations.',
 'https://jkbank.com', true, 21,
 '[{"label":"Helpline","number":"1800-180-2087"},{"label":"Customer Care","number":"0194-2481930"}]',
 '[{"label":"HR","email":"hr@jkbank.com"}]',
 ARRAY['jk bank', 'banking jobs', 'po', 'clerk']),

('AIIMS Jammu', 'All India Institute of Medical Sciences Jammu', 'aiims-jammu', 'university', 'university',
 'AIIMS Jammu is a premier medical institution of national importance offering MBBS, nursing, and paramedical programs. Admissions through NEET-UG and AIIMS-specific entrance for nursing programs.',
 'https://aiimsjammu.edu.in', true, 22,
 '[{"label":"Office","number":"0191-2584220"}]',
 '[]',
 ARRAY['aiims jammu', 'medical', 'mbbs', 'nursing'])

ON CONFLICT (slug) DO NOTHING;


-- =============================================================================
-- 3. CATEGORIES (12 categories)
-- =============================================================================

INSERT INTO categories (name, slug, type, icon, color, description, display_order) VALUES
('Government Jobs', 'government-jobs', 'post', 'Briefcase', '#6366f1', 'State and central government job notifications for J&K', 1),
('Bank Jobs', 'bank-jobs', 'post', 'Landmark', '#06b6d4', 'Banking sector recruitment including J&K Bank and nationalized banks', 2),
('University Admissions', 'university-admissions', 'post', 'GraduationCap', '#22c55e', 'Admission notifications from J&K universities', 3),
('Entrance Exams', 'entrance-exams', 'post', 'FileText', '#f59e0b', 'Entrance examination notifications and updates', 4),
('Scholarships', 'scholarships', 'post', 'Award', '#ec4899', 'Scholarship opportunities for J&K students', 5),
('Results', 'results', 'post', 'Trophy', '#8b5cf6', 'Exam results and merit lists', 6),
('Answer Keys', 'answer-keys', 'post', 'Key', '#14b8a6', 'Official answer keys for various examinations', 7),
('Admit Cards', 'admit-cards', 'post', 'CreditCard', '#f97316', 'Admit card and hall ticket download notifications', 8),
('Date Sheets', 'date-sheets', 'post', 'Calendar', '#64748b', 'Examination date sheets and schedules', 9),
('Counselling', 'counselling', 'post', 'Users', '#ef4444', 'Counselling schedules and seat allotment updates', 10),
('Teaching Jobs', 'teaching-jobs', 'post', 'BookOpen', '#10b981', 'Teaching and academic positions in schools and universities', 11),
('Defence Jobs', 'defence-jobs', 'post', 'Shield', '#dc2626', 'Military and paramilitary recruitment notifications', 12)
ON CONFLICT (slug) DO NOTHING;


-- =============================================================================
-- 4. POSTS (22 diverse posts)
-- =============================================================================

-- Helper: We reference organizations by subquery on slug.

-- ─── GOVERNMENT JOBS (5) ─────────────────────────────────────────────────────

INSERT INTO posts (organization_id, title, slug, description, short_description, post_type, status, priority, total_vacancies, vacancy_breakdown, qualification, age_limit, salary_range, application_fee, notification_date, start_date, last_date, apply_link, tags, search_keywords, is_featured, published_at) VALUES

((SELECT id FROM organizations WHERE slug = 'jkssb'),
 'JKSSB Junior Assistant Recruitment 2026 - 1,140 Posts',
 'jkssb-junior-assistant-2026',
 'The Jammu & Kashmir Services Selection Board (JKSSB) has released the official notification for the recruitment of Junior Assistants across various government departments. A total of 1,140 vacancies have been advertised. Candidates with a Graduate degree and typing skills are eligible to apply. The selection process includes a written CBT exam followed by a skill/typing test.',
 'JKSSB invites applications for 1,140 Junior Assistant posts across J&K government departments.',
 'job', 'active', 'high',
 1140,
 '{"general":456,"sc":91,"st":114,"obc":228,"ews":114,"rrb":57,"cdp":80}',
 'Graduate from a recognized university with typing speed of 35 WPM in English',
 '18-40 years (5 years relaxation for SC/ST/RBA/OSC, 3 years for OBC)',
 'Rs. 25,500 - 81,100 (Level 4)',
 '{"general":500,"sc":250,"st":250,"ews":250,"exs":0}',
 '2026-02-15', '2026-03-01', '2026-04-15',
 'https://jkssb.nic.in',
 ARRAY['jkssb', 'junior assistant', 'government job', 'graduate'],
 'jkssb junior assistant recruitment 2026 class iv graduate typing government job',
 true, NOW() - INTERVAL '10 days'),

((SELECT id FROM organizations WHERE slug = 'jkssb'),
 'JKSSB Accounts Assistant Recruitment 2026 - 600 Posts',
 'jkssb-accounts-assistant-2026',
 'JKSSB has announced the recruitment of Accounts Assistants (Finance Account Assistants) in various departments under the UT of J&K. The posts carry a pay scale of Level-4 and require commerce graduates. Selection through CBT-based examination.',
 'JKSSB announces 600 vacancies for Accounts Assistant posts in J&K government departments.',
 'job', 'active', 'normal',
 600,
 '{"general":240,"sc":48,"st":60,"obc":120,"ews":60,"rrb":36,"cdp":36}',
 'B.Com from a recognized university',
 '18-40 years (relaxation as per J&K reservation rules)',
 'Rs. 25,500 - 81,100 (Level 4)',
 '{"general":500,"sc":250,"st":250,"ews":250,"exs":0}',
 '2026-02-20', '2026-03-05', '2026-04-20',
 'https://jkssb.nic.in',
 ARRAY['jkssb', 'accounts assistant', 'commerce', 'finance'],
 'jkssb accounts assistant recruitment 2026 bcom commerce finance government',
 false, NOW() - INTERVAL '8 days'),

((SELECT id FROM organizations WHERE slug = 'jkpsc'),
 'JKPSC KAS Prelims 2026 - Combined Competitive Examination',
 'jkpsc-kas-prelims-2026',
 'The J&K Public Service Commission has released the notification for Kashmir Administrative Service (KAS) Combined Competitive Examination 2026. This is a prestigious examination for recruitment to Group A and B gazetted posts in J&K UT administration. The exam comprises Prelims (Objective), Mains (Descriptive), and Interview.',
 'JKPSC announces KAS Combined Competitive Examination 2026 for gazetted posts.',
 'job', 'active', 'urgent',
 185,
 '{"kas":50,"jkps":30,"jkas":40,"accounts":35,"cooperative":30}',
 'Graduate degree from a recognized university',
 '21-37 years (relaxation as per government rules)',
 'Rs. 56,100 - 1,77,500 (Level 10-12)',
 '{"general":1200,"sc":600,"st":600,"ews":600,"exs":0}',
 '2026-01-15', '2026-02-01', '2026-03-31',
 'https://jkpsc.nic.in',
 ARRAY['jkpsc', 'kas', 'civil services', 'gazetted officer'],
 'jkpsc kas prelims 2026 combined competitive examination civil services administrative',
 true, NOW() - INTERVAL '30 days'),

((SELECT id FROM organizations WHERE slug = 'jk-police'),
 'J&K Police Sub Inspector Recruitment 2026 - 350 Posts',
 'jk-police-si-recruitment-2026',
 'J&K Police has advertised 350 vacancies for the post of Sub Inspector in the Executive cadre. Candidates must be graduates and will be selected through a written examination followed by a physical efficiency test (PET), physical standard test (PST), and interview. Both male and female candidates can apply.',
 'J&K Police invites applications for 350 Sub Inspector vacancies in Executive cadre.',
 'job', 'active', 'high',
 350,
 '{"general":140,"sc":28,"st":35,"obc":70,"ews":35,"rrb":21,"cdp":21}',
 'Bachelor''s degree from a recognized university',
 '20-28 years (relaxation for reserved categories as per rules)',
 'Rs. 35,400 - 1,12,400 (Level 6)',
 '{"general":600,"sc":300,"st":300,"ews":300}',
 '2026-03-01', '2026-03-10', '2026-04-30',
 'https://jkpolice.gov.in',
 ARRAY['jk police', 'sub inspector', 'si', 'police recruitment'],
 'jk police sub inspector si recruitment 2026 executive cadre physical test',
 true, NOW() - INTERVAL '5 days'),

((SELECT id FROM organizations WHERE slug = 'jk-bank'),
 'J&K Bank Probationary Officer Recruitment 2026 - 250 Posts',
 'jk-bank-po-recruitment-2026',
 'Jammu & Kashmir Bank has announced recruitment for Probationary Officers (PO) for the year 2026. Graduates aged 21-30 can apply. The selection process involves an online written test followed by an interview. Candidates selected will undergo a training period before being posted to branches across J&K.',
 'J&K Bank announces 250 vacancies for Probationary Officers. Apply online before the last date.',
 'job', 'active', 'high',
 250,
 '{"general":125,"sc":25,"st":25,"obc":50,"ews":25}',
 'Graduate from a recognized university with minimum 60% marks (55% for SC/ST)',
 '21-30 years (relaxation as per bank norms)',
 'Rs. 36,000 - 63,840 (Starting Basic Pay)',
 '{"general":850,"sc":175,"st":175,"obc":175,"ews":175}',
 '2026-03-05', '2026-03-15', '2026-04-25',
 'https://jkbank.com/careers',
 ARRAY['jk bank', 'po', 'probationary officer', 'banking'],
 'jk bank probationary officer po recruitment 2026 banking jobs graduate',
 true, NOW() - INTERVAL '3 days'),

-- ─── ADMISSIONS (5) ──────────────────────────────────────────────────────────

((SELECT id FROM organizations WHERE slug = 'kashmir-university'),
 'University of Kashmir - PG Admissions 2026 (M.A / M.Sc / M.Com)',
 'ku-pg-admissions-2026',
 'The University of Kashmir has opened the admission portal for various Postgraduate programs for the academic session 2026-27. Admissions are available in M.A, M.Sc, M.Com, MBA, MCA, LLM, and other PG programs across departments and satellite campuses. Selection is based on entrance test conducted by the university.',
 'KU invites applications for PG admissions 2026-27 in M.A, M.Sc, M.Com and other programs.',
 'admission', 'active', 'normal',
 NULL,
 NULL,
 'Bachelor''s degree in the relevant discipline from a recognized university with minimum 45% marks',
 NULL,
 NULL,
 '{"general":1100,"sc":550,"st":550}',
 '2026-03-15', '2026-03-20', '2026-04-30',
 'https://kashmiruniversity.net/admissions',
 ARRAY['kashmir university', 'pg admission', 'msc', 'mcom', 'mba'],
 'kashmir university ku pg admissions 2026 ma msc mcom mba mca postgraduate srinagar',
 true, NOW() - INTERVAL '7 days'),

((SELECT id FROM organizations WHERE slug = 'jammu-university'),
 'University of Jammu - B.Ed Admissions 2026',
 'ju-bed-admissions-2026',
 'The University of Jammu invites applications for the two-year B.Ed (Bachelor of Education) program for the session 2026-28. Admission is based on the entrance test conducted by the university. Candidates with a graduate/postgraduate degree with minimum 50% marks are eligible.',
 'University of Jammu announces B.Ed admissions 2026-28. Apply through the online portal.',
 'admission', 'active', 'normal',
 NULL,
 NULL,
 'Graduate/Postgraduate degree with minimum 50% marks from a recognized university',
 NULL,
 NULL,
 '{"general":800,"sc":400,"st":400}',
 '2026-03-10', '2026-03-15', '2026-04-20',
 'https://jammuuniversity.ac.in',
 ARRAY['jammu university', 'bed', 'education', 'teaching'],
 'jammu university ju bed bachelor education admissions 2026 teaching training',
 false, NOW() - INTERVAL '12 days'),

((SELECT id FROM organizations WHERE slug = 'iust'),
 'IUST B.Tech / Integrated M.Tech Admissions 2026',
 'iust-btech-admissions-2026',
 'Islamic University of Science and Technology (IUST) Awantipora invites applications for admission to B.Tech and Integrated M.Tech programs for the session 2026-27. Programs available: CSE, ECE, Civil, Mechanical, and Food Technology. Admission based on JKCET / JEE Main score.',
 'IUST Awantipora announces B.Tech and Integrated M.Tech admissions for 2026-27 session.',
 'admission', 'active', 'normal',
 NULL,
 NULL,
 '10+2 with Physics, Chemistry, and Mathematics with minimum 45% marks',
 NULL,
 NULL,
 '{"general":600,"sc":300,"st":300}',
 '2026-03-01', '2026-03-10', '2026-05-15',
 'https://iust.ac.in/admissions',
 ARRAY['iust', 'btech', 'engineering', 'awantipora'],
 'iust btech mtech engineering admissions 2026 awantipora cse ece civil mechanical',
 false, NOW() - INTERVAL '14 days'),

((SELECT id FROM organizations WHERE slug = 'bgsbu'),
 'BGSBU Rajouri - UG/PG Admissions 2026',
 'bgsbu-admissions-2026',
 'Baba Ghulam Shah Badshah University, Rajouri has opened online admissions for various UG and PG programs for the academic session 2026-27. Programs include B.Sc, B.A, BCA, BBA, M.Sc, M.A, MBA, MCA, and B.Tech. Special focus on students from Pir Panjal region.',
 'BGSBU Rajouri invites applications for UG and PG admissions 2026-27.',
 'admission', 'active', 'normal',
 NULL,
 NULL,
 'As per individual program requirements - 10+2 for UG, Graduate for PG programs',
 NULL,
 NULL,
 '{"general":500,"sc":250,"st":250}',
 '2026-02-25', '2026-03-01', '2026-05-10',
 'https://bgsbu.ac.in/admissions',
 ARRAY['bgsbu', 'rajouri', 'admissions', 'ug', 'pg'],
 'bgsbu rajouri admissions 2026 bsc ba bca bba msc ma mba mca btech ug pg',
 false, NOW() - INTERVAL '20 days'),

((SELECT id FROM organizations WHERE slug = 'nit-srinagar'),
 'NIT Srinagar - M.Tech / Ph.D Admissions 2026',
 'nit-srinagar-mtech-phd-2026',
 'National Institute of Technology Srinagar invites applications for M.Tech and Ph.D programs for the academic session 2026-27. M.Tech admission is based on valid GATE score. Ph.D admission through written test and interview. Available in CSE, ECE, EE, ME, Civil, Chemical, Metallurgical, IT, Physics, Chemistry, and Mathematics.',
 'NIT Srinagar opens M.Tech and Ph.D admissions 2026-27 based on GATE score.',
 'admission', 'active', 'normal',
 NULL,
 NULL,
 'M.Tech: B.Tech with valid GATE score. Ph.D: M.Tech/M.Sc with NET/GATE qualification preferred.',
 NULL,
 NULL,
 '{"general":800,"sc":400,"st":400,"obc":400}',
 '2026-03-20', '2026-03-25', '2026-05-20',
 'https://nitsri.ac.in/admissions',
 ARRAY['nit srinagar', 'mtech', 'phd', 'gate', 'research'],
 'nit srinagar mtech phd admissions 2026 gate research engineering national institute technology',
 false, NOW() - INTERVAL '2 days'),

-- ─── ENTRANCE EXAMS (3) ──────────────────────────────────────────────────────

((SELECT id FROM organizations WHERE slug = 'jakbopee'),
 'JKCET 2026 - J&K Common Entrance Test for Engineering',
 'jkcet-2026',
 'The J&K Board of Professional Entrance Examinations (JAKBOPEE) has announced JKCET 2026 for admission to B.Tech/B.E programs in government and private engineering colleges across J&K UT. The exam will be conducted in CBT mode covering Physics, Chemistry, and Mathematics. Candidates who have passed 10+2 with PCM are eligible.',
 'JAKBOPEE announces JKCET 2026 for B.Tech admissions in J&K engineering colleges.',
 'entrance_exam', 'active', 'high',
 NULL,
 NULL,
 '10+2 with Physics, Chemistry, and Mathematics with minimum 45% marks (40% for reserved categories)',
 '17-25 years',
 NULL,
 '{"general":1000,"sc":500,"st":500}',
 '2026-02-01', '2026-02-15', '2026-04-10',
 'https://jakbopee.org',
 ARRAY['jkcet', 'engineering entrance', 'jakbopee', 'btech'],
 'jkcet 2026 common entrance test engineering btech jakbopee j&k physics chemistry mathematics',
 true, NOW() - INTERVAL '25 days'),

((SELECT id FROM organizations WHERE slug = 'jkssb'),
 'JKSSB Class IV Exam 2026 - Schedule & Pattern',
 'jkssb-class-iv-exam-2026',
 'JKSSB has released the examination schedule and pattern for the Class IV recruitment exam 2026. The exam will be conducted in multiple shifts through Computer Based Test (CBT) mode. Subjects include General Awareness, Quantitative Aptitude, English Language, and subject-specific knowledge. Download your admit card from the official portal.',
 'JKSSB Class IV exam schedule and pattern released for 2026 recruitment cycle.',
 'entrance_exam', 'active', 'normal',
 NULL,
 NULL,
 '10th / 12th pass depending on the post applied for',
 NULL,
 NULL,
 NULL,
 '2026-03-01', NULL, NULL,
 'https://jkssb.nic.in',
 ARRAY['jkssb', 'class iv', 'exam schedule', 'cbt'],
 'jkssb class iv exam 2026 schedule pattern cbt recruitment peon driver',
 false, NOW() - INTERVAL '15 days'),

((SELECT id FROM organizations WHERE slug = 'jkpsc'),
 'JKPSC Combined Competitive (Mains) Exam 2025 - Schedule Released',
 'jkpsc-ccm-mains-2025-schedule',
 'JKPSC has released the schedule for Combined Competitive (Mains) Examination 2025 for candidates who qualified the Prelims. The Mains exam will consist of descriptive papers covering General Studies, Essay, Optional Subjects, and Language papers. Candidates should check the detailed timetable on the official website.',
 'JKPSC releases Mains exam schedule for Combined Competitive Examination 2025.',
 'entrance_exam', 'upcoming', 'high',
 NULL,
 NULL,
 'Candidates who qualified JKPSC CCE Prelims 2025',
 NULL,
 NULL,
 NULL,
 '2026-03-20', NULL, NULL,
 'https://jkpsc.nic.in',
 ARRAY['jkpsc', 'kas mains', 'civil services', 'descriptive exam'],
 'jkpsc combined competitive mains exam 2025 kas schedule timetable descriptive',
 true, NOW() - INTERVAL '1 day'),

-- ─── RESULTS (3) ─────────────────────────────────────────────────────────────

((SELECT id FROM organizations WHERE slug = 'jkssb'),
 'JKSSB Patwari Exam 2025 - Final Result & Selection List',
 'jkssb-patwari-result-2025',
 'JKSSB has declared the final result and selection list for the Patwari recruitment exam conducted in November 2025. Candidates can check their result on the official JKSSB website. The selection list includes candidates selected for appointment as Patwari in Revenue Department across all districts of J&K.',
 'JKSSB Patwari 2025 final result and selection list declared. Check now.',
 'result', 'result_out', 'normal',
 NULL, NULL,
 'Revenue Patwari exam candidates',
 NULL, NULL, NULL,
 '2025-11-15', NULL, NULL,
 'https://jkssb.nic.in/results',
 ARRAY['jkssb', 'patwari', 'result', 'selection list', 'revenue'],
 'jkssb patwari result 2025 selection list final merit revenue department',
 false, NOW() - INTERVAL '20 days'),

((SELECT id FROM organizations WHERE slug = 'jkbose'),
 'JKBOSE Class 12th Annual Result 2025 - Kashmir Division',
 'jkbose-12th-result-2025-kashmir',
 'The J&K Board of School Education has declared the Class 12th Annual Regular Examination results for the Kashmir Division. Students can check their results on the official JKBOSE website or through the JK Career Hub result checker. The overall pass percentage this year stands at 72.4%.',
 'JKBOSE 12th class annual result 2025 declared for Kashmir Division. Check marks online.',
 'result', 'result_out', 'urgent',
 NULL, NULL,
 'Class 12th students of Kashmir Division (Annual Regular 2025)',
 NULL, NULL, NULL,
 '2025-12-20', NULL, NULL,
 'https://jkbose.nic.in/results',
 ARRAY['jkbose', '12th result', 'kashmir', 'board exam', 'annual'],
 'jkbose class 12th result 2025 kashmir division annual regular board examination marks',
 true, NOW() - INTERVAL '60 days'),

((SELECT id FROM organizations WHERE slug = 'jk-bank'),
 'J&K Bank Banking Associate Result 2025 - Prelims Scorecard',
 'jk-bank-ba-prelims-result-2025',
 'J&K Bank has released the Prelims examination result for Banking Associate recruitment 2025. Candidates who appeared for the online preliminary exam can check their scorecard and shortlisting status on the official J&K Bank recruitment portal. Shortlisted candidates will be called for the Mains examination.',
 'J&K Bank Banking Associate Prelims 2025 result declared. Check scorecard online.',
 'result', 'result_out', 'normal',
 NULL, NULL,
 'Banking Associate Prelims exam candidates',
 NULL, NULL, NULL,
 '2026-01-10', NULL, NULL,
 'https://jkbank.com/careers',
 ARRAY['jk bank', 'banking associate', 'result', 'prelims', 'scorecard'],
 'jk bank banking associate prelims result 2025 scorecard shortlist mains',
 false, NOW() - INTERVAL '45 days'),

-- ─── SCHOLARSHIPS (2) ────────────────────────────────────────────────────────

((SELECT id FROM organizations WHERE slug = 'jkssb'),
 'Post-Matric Scholarship 2026 for J&K SC/ST/OBC Students',
 'post-matric-scholarship-jk-2026',
 'The Government of J&K invites applications for Post-Matric Scholarship 2026 for students belonging to SC, ST, and OBC categories studying in Class 11th and above including professional and technical courses. The scholarship covers tuition fees, maintenance allowance, and book grant. Apply through the National Scholarship Portal (NSP).',
 'Post-Matric Scholarship 2026 open for J&K SC/ST/OBC students. Apply via NSP portal.',
 'scholarship', 'active', 'normal',
 NULL, NULL,
 'Class 11th and above students belonging to SC/ST/OBC categories from J&K',
 NULL,
 NULL,
 NULL,
 '2026-02-01', '2026-02-15', '2026-04-30',
 'https://scholarships.gov.in',
 ARRAY['scholarship', 'post matric', 'sc', 'st', 'obc', 'nsp'],
 'post matric scholarship 2026 jk sc st obc national scholarship portal nsp government',
 false, NOW() - INTERVAL '18 days'),

((SELECT id FROM organizations WHERE slug = 'kashmir-university'),
 'Merit-cum-Means Scholarship 2026 for Minority Students',
 'merit-cum-means-scholarship-2026',
 'Ministry of Minority Affairs invites applications for the Merit-cum-Means based Scholarship for students belonging to minority communities pursuing professional and technical courses. J&K students can apply through the National Scholarship Portal. Annual family income should not exceed Rs. 2.5 Lakh. Scholarship amount up to Rs. 20,000 per annum.',
 'Merit-cum-Means Scholarship 2026 for minority students in professional courses.',
 'scholarship', 'active', 'normal',
 NULL, NULL,
 'Minority community students in professional/technical courses with family income below Rs. 2.5 Lakh',
 NULL,
 'Up to Rs. 20,000 per annum',
 NULL,
 '2026-01-15', '2026-02-01', '2026-05-15',
 'https://scholarships.gov.in',
 ARRAY['scholarship', 'minority', 'merit cum means', 'nsp'],
 'merit cum means scholarship 2026 minority students professional technical courses nsp',
 false, NOW() - INTERVAL '30 days'),

-- ─── ADMIT CARDS (2) ─────────────────────────────────────────────────────────

((SELECT id FROM organizations WHERE slug = 'jkssb'),
 'JKSSB Junior Assistant Admit Card 2026 - Download Now',
 'jkssb-junior-assistant-admit-card-2026',
 'JKSSB has released the admit cards for Junior Assistant (CBT) Examination 2026. Candidates who successfully submitted their applications can download their admit cards from the official JKSSB portal. The admit card contains exam center details, reporting time, and important instructions. Carry a valid photo ID along with the admit card.',
 'JKSSB Junior Assistant 2026 admit card released. Download from official portal.',
 'admit_card', 'active', 'urgent',
 NULL, NULL,
 'Candidates who applied for JKSSB Junior Assistant 2026',
 NULL, NULL, NULL,
 '2026-03-25', NULL, NULL,
 'https://jkssb.nic.in/admit-card',
 ARRAY['jkssb', 'admit card', 'junior assistant', 'hall ticket'],
 'jkssb junior assistant admit card 2026 download hall ticket cbt examination',
 true, NOW() - INTERVAL '1 day'),

((SELECT id FROM organizations WHERE slug = 'jk-police'),
 'J&K Police Constable PET Admit Card 2026',
 'jk-police-constable-pet-admit-card-2026',
 'J&K Police has released the Physical Efficiency Test (PET) admit cards for Constable recruitment 2026. Candidates who cleared the written examination are eligible to download their PET admit cards. The PET schedule is zone-wise. Candidates must report at the designated center with admit card, original ID proof, and previous exam scorecard.',
 'J&K Police Constable PET 2026 admit card released. Download zone-wise schedule.',
 'admit_card', 'active', 'high',
 NULL, NULL,
 'Written exam qualified candidates for J&K Police Constable 2026',
 NULL, NULL, NULL,
 '2026-03-20', NULL, NULL,
 'https://jkpolice.gov.in',
 ARRAY['jk police', 'constable', 'pet', 'admit card', 'physical test'],
 'jk police constable pet admit card 2026 physical efficiency test download',
 false, NOW() - INTERVAL '4 days')

ON CONFLICT (slug) DO NOTHING;


-- =============================================================================
-- 5. APP SETTINGS
-- =============================================================================

INSERT INTO app_settings (key, value, category, description) VALUES
('site_name', '"JK Career Hub"', 'general', 'Site name displayed everywhere'),
('site_tagline', '"Jobs, Admissions, Exams - Everything J&K"', 'general', 'Site tagline'),
('site_logo', '"/logo.png"', 'general', 'Site logo URL'),

('whatsapp_number', '"+919797979797"', 'contact', 'WhatsApp support number'),
('telegram_channel', '"https://t.me/jkcareerhub"', 'contact', 'Telegram channel link'),
('support_email', '"support@jkcareerhub.com"', 'contact', 'Support email address'),

('social_links', '{"whatsapp":"https://wa.me/919797979797","telegram":"https://t.me/jkcareerhub","youtube":"https://youtube.com/@jkcareerhub","instagram":"https://instagram.com/jkcareerhub","twitter":"https://twitter.com/jkcareerhub","facebook":"https://facebook.com/jkcareerhub"}', 'social', 'Social media links'),

('seo_defaults', '{"title_suffix":"| JK Career Hub","default_description":"J&K''s #1 platform for government jobs, university admissions, entrance exams, scholarships & career guidance.","default_og_image":"/og-image.png"}', 'seo', 'Default SEO settings'),

('theme', '{"primary":"#6366f1","secondary":"#06b6d4","accent":"#22c55e","dark_mode":true,"font":"Inter","radius":"12px"}', 'theme', 'Theme/appearance settings'),

('features', '{"show_blog":true,"show_scholarships":true,"show_testimonials":true,"show_services":true,"enable_premium":false,"enable_ads":false,"show_popup":false,"maintenance_mode":false,"show_important_dates":true,"show_faqs":true}', 'features', 'Feature flags'),

('home_sections', '[{"type":"banner_carousel","enabled":true,"order":1},{"type":"stats_strip","enabled":true,"order":2},{"type":"org_grid","enabled":true,"order":3,"title":"J&K Government Jobs","filter":{"type":"govt_board"}},{"type":"latest_posts","enabled":true,"order":4,"title":"Latest Notifications","limit":6},{"type":"closing_soon","enabled":true,"order":5,"limit":4},{"type":"org_grid","enabled":true,"order":6,"title":"Universities & Admissions","filter":{"type":"university"}},{"type":"entrance_exams","enabled":true,"order":7},{"type":"results_strip","enabled":true,"order":8},{"type":"scholarship_spotlight","enabled":true,"order":9},{"type":"important_dates","enabled":true,"order":10},{"type":"blog_highlights","enabled":true,"order":11,"limit":3},{"type":"testimonials","enabled":true,"order":12},{"type":"faq_section","enabled":true,"order":13}]', 'home', 'Home page section configuration'),

('notification_settings', '{"auto_notify_new_post":true,"deadline_reminder_days":[7,3,1],"auto_close_expired":true,"daily_digest_enabled":false,"push_enabled":true,"whatsapp_enabled":false,"email_digest_time":"09:00"}', 'notifications', 'Notification automation settings'),

('premium_pricing', '{"monthly":99,"quarterly":249,"yearly":799,"features":["Ad-free experience","Priority notifications","Solved papers access","Career counselling discount"]}', 'monetization', 'Premium subscription pricing'),

('popup_announcement', '{"enabled":false,"title":"","body":"","link":"","image":""}', 'general', 'Popup announcement config'),

('analytics', '{"google_analytics_id":"","facebook_pixel_id":"","clarity_id":""}', 'analytics', 'Analytics and tracking IDs')

ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW();


-- =============================================================================
-- 6. MENUS
-- =============================================================================

-- Clear existing menus to avoid duplicates on re-run
DELETE FROM menus;

-- Header menus
INSERT INTO menus (location, label, icon, link_type, link_value, display_order, is_active) VALUES
('header', 'Home', 'Home', 'internal', '/', 0, true),
('header', 'Jobs', 'Briefcase', 'internal', '/jobs', 1, true),
('header', 'Admissions', 'GraduationCap', 'internal', '/admissions', 2, true),
('header', 'Results', 'Trophy', 'internal', '/results', 3, true),
('header', 'Entrance Exams', 'FileText', 'internal', '/entrance-exams', 4, true),
('header', 'Scholarships', 'Award', 'internal', '/scholarships', 5, true);

-- Mobile bottom navigation
INSERT INTO menus (location, label, icon, link_type, link_value, display_order, is_active) VALUES
('mobile_bottom', 'Home', 'Home', 'internal', '/', 1, true),
('mobile_bottom', 'Jobs', 'Briefcase', 'internal', '/jobs', 2, true),
('mobile_bottom', 'Guidance', 'Compass', 'internal', '/guidance', 3, true),
('mobile_bottom', 'Results', 'Trophy', 'internal', '/results', 4, true),
('mobile_bottom', 'Profile', 'User', 'internal', '/dashboard', 5, true);

-- Footer link menus
INSERT INTO menus (location, label, icon, link_type, link_value, display_order, is_active) VALUES
('footer_links', 'About Us', 'Info', 'internal', '/about', 1, true),
('footer_links', 'Contact', 'Phone', 'internal', '/contact', 2, true),
('footer_links', 'Terms of Service', 'FileText', 'internal', '/terms', 3, true),
('footer_links', 'Privacy Policy', 'Shield', 'internal', '/privacy', 4, true),
('footer_links', 'Disclaimer', 'AlertCircle', 'internal', '/disclaimer', 5, true);

-- Footer quick links
INSERT INTO menus (location, label, icon, link_type, link_value, display_order, is_active) VALUES
('footer_quick', 'JKSSB Jobs', 'Briefcase', 'internal', '/organizations/jkssb', 1, true),
('footer_quick', 'JKPSC Updates', 'FileText', 'internal', '/organizations/jkpsc', 2, true),
('footer_quick', 'KU Admissions', 'GraduationCap', 'internal', '/organizations/kashmir-university', 3, true),
('footer_quick', 'JKBOSE Results', 'Trophy', 'internal', '/organizations/jkbose', 4, true),
('footer_quick', 'Scholarships', 'Award', 'internal', '/scholarships', 5, true),
('footer_quick', 'Career Guidance', 'Compass', 'internal', '/guidance', 6, true);


-- =============================================================================
-- 7. FAQs (10 platform FAQs)
-- =============================================================================

INSERT INTO faqs (question, answer, category, display_order, is_active) VALUES
('What is JK Career Hub?',
 'JK Career Hub is a one-stop platform for students and job seekers in Jammu & Kashmir. We provide the latest updates on government jobs, university admissions, entrance exams, scholarships, results, and career guidance -- all in one place.',
 'general', 1, true),

('Is JK Career Hub free to use?',
 'Yes, JK Career Hub is completely free to use. You can browse all job notifications, admission alerts, results, and other updates without any charges. We also offer an optional premium plan with additional features like ad-free browsing and priority notifications.',
 'general', 2, true),

('How do I get notified about new job openings?',
 'You can enable push notifications by allowing notifications in your browser or by subscribing to our Telegram channel and WhatsApp group. You can also customize your notification preferences from your dashboard to receive alerts for specific organizations or categories.',
 'notifications', 3, true),

('Are the job notifications on JK Career Hub verified?',
 'Yes, all job notifications and admission alerts published on JK Career Hub are sourced directly from official government websites and verified by our editorial team before publishing. We always provide links to official notification PDFs and application portals.',
 'general', 4, true),

('How do I apply for a government job listed on JK Career Hub?',
 'JK Career Hub provides all the details you need -- eligibility, important dates, fees, and the official apply link. Click the "Apply Now" button on any job listing to be redirected to the official recruitment portal where you can submit your application.',
 'jobs', 5, true),

('Can I save posts and track application deadlines?',
 'Yes! Create a free account to save posts to your dashboard, track application deadlines, and receive reminders before last dates. You can also mark posts as "Applied" to keep track of your applications.',
 'features', 6, true),

('Does JK Career Hub cover only J&K government jobs?',
 'While our primary focus is on J&K-specific opportunities (JKSSB, JKPSC, J&K Police, universities etc.), we also cover central government jobs from SSC, UPSC, Railways, Banking, and Defence that are relevant to J&K candidates.',
 'general', 7, true),

('How often is the content updated?',
 'Our team monitors official websites daily and publishes updates within hours of any new notification being released. For time-sensitive posts like results and admit cards, we aim to publish within 30 minutes of the official announcement.',
 'general', 8, true),

('Can I contribute to JK Career Hub or report incorrect information?',
 'Absolutely! If you find any incorrect information or want to suggest improvements, please use the Contact page or reach out to us on WhatsApp/Telegram. We take accuracy very seriously and will address any issues promptly.',
 'general', 9, true),

('What districts and regions does JK Career Hub cover?',
 'JK Career Hub covers all 20 districts of J&K UT -- from Srinagar, Anantnag, Baramulla, and Pulwama in the Kashmir division to Jammu, Kathua, Rajouri, and Poonch in the Jammu division. Our content is relevant for candidates across the entire Union Territory.',
 'general', 10, true)

ON CONFLICT DO NOTHING;


-- =============================================================================
-- 8. TESTIMONIALS (6 testimonials)
-- =============================================================================

INSERT INTO testimonials (name, role, content, rating, is_featured, is_active, display_order) VALUES
('Aamir Rashid',
 'JKSSB Selected Candidate, Anantnag',
 'JK Career Hub helped me stay updated with every JKSSB notification. I got the Junior Assistant selection because I never missed a deadline. The push notifications are a lifesaver for serious aspirants in Kashmir.',
 5, true, true, 1),

('Sana Farooq',
 'KU PG Student, Srinagar',
 'I found out about the Kashmir University PG admissions through JK Career Hub before my friends even knew about it. The platform is well-organized and the date reminders ensured I submitted my form on time.',
 5, true, true, 2),

('Rahul Sharma',
 'Bank PO Aspirant, Jammu',
 'Being from Jammu, I was looking for a platform that covers both J&K and central government opportunities. JK Career Hub has everything from J&K Bank to IBPS in one place. Very convenient and regularly updated.',
 4, true, true, 3),

('Mehreen Bano',
 'B.Ed Student, Baramulla',
 'The scholarship section on JK Career Hub is a blessing. I got to know about the Post-Matric Scholarship through this platform and applied on time. The step-by-step guidance articles are very helpful for first-time applicants.',
 5, true, true, 4),

('Tariq Ahmed Lone',
 'JKPSC KAS Aspirant, Budgam',
 'Preparing for KAS is demanding, and keeping track of notifications from JKPSC can be overwhelming. JK Career Hub consolidates everything -- exam schedules, syllabus, previous papers, and result updates. It has become my daily go-to resource.',
 5, false, true, 5),

('Priya Gupta',
 'NIT Srinagar Graduate, Kathua',
 'I discovered JK Career Hub while looking for M.Tech admission updates at NIT Srinagar. The detailed post with eligibility, fees, and direct apply links saved me hours of searching through different websites. Highly recommended.',
 4, false, true, 6)

ON CONFLICT DO NOTHING;


-- =============================================================================
-- 9. BANNERS (3 banners)
-- =============================================================================

INSERT INTO banners (title, image_url, mobile_image_url, link_url, link_type, position, display_order, starts_at, ends_at, is_active) VALUES
('JKSSB 2026 Mega Recruitment - 1,140+ Vacancies',
 '/images/banners/jkssb-mega-recruitment-2026.jpg',
 '/images/banners/jkssb-mega-recruitment-2026-mobile.jpg',
 '/posts/jkssb-junior-assistant-2026',
 'internal', 'home_top', 1,
 NOW() - INTERVAL '5 days', NOW() + INTERVAL '30 days', true),

('JKCET 2026 Registration Open - Apply Before April 10',
 '/images/banners/jkcet-2026-registration.jpg',
 '/images/banners/jkcet-2026-registration-mobile.jpg',
 '/posts/jkcet-2026',
 'internal', 'home_top', 2,
 NOW() - INTERVAL '3 days', NOW() + INTERVAL '15 days', true),

('Join Our Telegram Channel for Instant Alerts',
 '/images/banners/telegram-channel-banner.jpg',
 '/images/banners/telegram-channel-banner-mobile.jpg',
 'https://t.me/jkcareerhub',
 'external', 'home_top', 3,
 NOW(), NOW() + INTERVAL '90 days', true)

ON CONFLICT DO NOTHING;


-- =============================================================================
-- 10. IMPORTANT DATES (12 upcoming dates)
-- =============================================================================

INSERT INTO important_dates (post_id, title, date, date_type, description, is_tentative) VALUES

((SELECT id FROM posts WHERE slug = 'jkssb-junior-assistant-2026'),
 'JKSSB Junior Assistant - Last Date to Apply',
 '2026-04-15', 'last_date',
 'Last date to submit online application for JKSSB Junior Assistant 2026 recruitment.',
 false),

((SELECT id FROM posts WHERE slug = 'jkssb-junior-assistant-2026'),
 'JKSSB Junior Assistant - CBT Exam Date',
 '2026-06-15', 'exam_date',
 'Computer Based Test for JKSSB Junior Assistant 2026. Exact date to be confirmed.',
 true),

((SELECT id FROM posts WHERE slug = 'jkssb-accounts-assistant-2026'),
 'JKSSB Accounts Assistant - Last Date to Apply',
 '2026-04-20', 'last_date',
 'Last date for online application submission for JKSSB Accounts Assistant recruitment.',
 false),

((SELECT id FROM posts WHERE slug = 'jkpsc-kas-prelims-2026'),
 'JKPSC KAS Prelims - Last Date to Apply',
 '2026-03-31', 'last_date',
 'Final date to submit online application for JKPSC KAS Combined Competitive Exam 2026.',
 false),

((SELECT id FROM posts WHERE slug = 'jkpsc-kas-prelims-2026'),
 'JKPSC KAS Prelims - Exam Date',
 '2026-06-22', 'exam_date',
 'JKPSC KAS Preliminary examination date. Two papers in a single day.',
 true),

((SELECT id FROM posts WHERE slug = 'jk-police-si-recruitment-2026'),
 'J&K Police SI - Last Date to Apply',
 '2026-04-30', 'last_date',
 'Final date for online application for J&K Police Sub Inspector recruitment 2026.',
 false),

((SELECT id FROM posts WHERE slug = 'jk-bank-po-recruitment-2026'),
 'J&K Bank PO - Last Date to Apply',
 '2026-04-25', 'last_date',
 'Last date to submit application for J&K Bank Probationary Officer recruitment.',
 false),

((SELECT id FROM posts WHERE slug = 'jk-bank-po-recruitment-2026'),
 'J&K Bank PO - Online Exam Date',
 '2026-05-25', 'exam_date',
 'Online written examination for J&K Bank PO recruitment. Admit card will be released 10 days prior.',
 true),

((SELECT id FROM posts WHERE slug = 'jkcet-2026'),
 'JKCET 2026 - Last Date to Apply',
 '2026-04-10', 'last_date',
 'Last date for JKCET 2026 application submission on JAKBOPEE portal.',
 false),

((SELECT id FROM posts WHERE slug = 'jkcet-2026'),
 'JKCET 2026 - Examination Date',
 '2026-05-18', 'exam_date',
 'JKCET 2026 Computer Based Test date. Physics, Chemistry, Mathematics papers.',
 true),

((SELECT id FROM posts WHERE slug = 'ku-pg-admissions-2026'),
 'KU PG Admissions - Last Date to Apply',
 '2026-04-30', 'last_date',
 'Deadline for University of Kashmir PG admission applications for session 2026-27.',
 false),

((SELECT id FROM posts WHERE slug = 'post-matric-scholarship-jk-2026'),
 'Post-Matric Scholarship - Last Date to Apply',
 '2026-04-30', 'last_date',
 'Last date to apply on National Scholarship Portal for Post-Matric Scholarship 2026.',
 false)

ON CONFLICT DO NOTHING;


COMMIT;

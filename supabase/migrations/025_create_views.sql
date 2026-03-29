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

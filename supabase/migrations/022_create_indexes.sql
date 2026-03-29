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

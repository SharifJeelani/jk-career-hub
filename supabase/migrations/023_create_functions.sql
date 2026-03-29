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

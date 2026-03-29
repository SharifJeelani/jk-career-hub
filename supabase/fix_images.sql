-- Fix all broken image URLs in the database
-- Run this in Supabase SQL Editor

-- ============================================================
-- 1. Fix Banner Images (use real online images)
-- ============================================================
UPDATE banners SET
  image_url = 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=1200&q=80',
  mobile_image_url = 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80'
WHERE title ILIKE '%JKSSB%' OR title ILIKE '%recruitment%';

UPDATE banners SET
  image_url = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80',
  mobile_image_url = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80'
WHERE title ILIKE '%JKCET%' OR title ILIKE '%exam%';

UPDATE banners SET
  image_url = 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=80',
  mobile_image_url = 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80'
WHERE title ILIKE '%telegram%' OR title ILIKE '%channel%';

-- Set all remaining banners with broken /images/ paths
UPDATE banners SET
  image_url = 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=1200&q=80',
  mobile_image_url = 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80'
WHERE image_url LIKE '/images/%';

-- ============================================================
-- 2. Fix Organization Logos (use placeholder initials service)
-- ============================================================
UPDATE organizations SET logo_url = NULL
WHERE logo_url LIKE '/images/%' OR logo_url LIKE '/logos/%' OR logo_url = '';

-- ============================================================
-- 3. Fix Post Featured Images
-- ============================================================
UPDATE posts SET featured_image = NULL
WHERE featured_image LIKE '/images/%' OR featured_image LIKE '/uploads/%';

-- ============================================================
-- 4. Fix Testimonial Avatars
-- ============================================================
UPDATE testimonials SET avatar_url = NULL
WHERE avatar_url LIKE '/images/%' OR avatar_url = '';

-- ============================================================
-- Done! All broken local paths cleared.
-- Organizations and posts will now show their text initials/fallback.
-- ============================================================

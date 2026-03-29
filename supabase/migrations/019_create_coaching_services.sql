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

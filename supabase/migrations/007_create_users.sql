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

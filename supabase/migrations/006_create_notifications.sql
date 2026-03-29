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

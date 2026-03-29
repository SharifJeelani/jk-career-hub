// file: app/api/cron/deadline-reminders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { notifyDeadline } from '@/lib/services/notification-service';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = createAdminClient();
    // Find posts with last_date in next 3 days
    const threeDaysFromNow = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const today = new Date().toISOString().split('T')[0];

    const { data: posts } = await supabase
      .from('posts')
      .select('id, title, slug, post_type, last_date')
      .eq('status', 'published')
      .gte('last_date', today)
      .lte('last_date', threeDaysFromNow);

    let notified = 0;
    for (const post of posts || []) {
      await notifyDeadline({ title: post.title, slug: post.slug, post_type: post.post_type, last_date: post.last_date });
      notified++;
    }

    return NextResponse.json({ success: true, notified });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

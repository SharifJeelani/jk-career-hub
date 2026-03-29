// file: app/api/cron/daily-digest/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { sendTelegramMessage } from '@/lib/services/telegram-service';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = createAdminClient();
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const { data: newPosts, count } = await supabase
      .from('posts')
      .select('title, slug, post_type', { count: 'exact' })
      .eq('status', 'published')
      .gte('published_at', yesterday)
      .order('published_at', { ascending: false })
      .limit(10);

    if (!count || count === 0) {
      return NextResponse.json({ success: true, message: 'No new posts today' });
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jkcareerhub.com';
    const typeMap: Record<string, string> = { job: 'jobs', admission: 'admissions', entrance_exam: 'entrance-exams', scholarship: 'scholarships' };

    let message = `📋 <b>Daily Digest — ${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</b>\n\n`;
    message += `📢 ${count} new post${count > 1 ? 's' : ''} today:\n\n`;

    for (const post of newPosts || []) {
      const url = `${baseUrl}/${typeMap[post.post_type] || 'jobs'}/${post.slug}`;
      message += `▸ <a href="${url}">${post.title}</a>\n`;
    }

    message += `\n🔗 <a href="${baseUrl}">Visit JK Career Hub</a>\n📱 @jkcareerhub`;

    await sendTelegramMessage(message);

    return NextResponse.json({ success: true, posts_count: count });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

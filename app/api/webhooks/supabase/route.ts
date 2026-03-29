// file: app/api/webhooks/supabase/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { notifyNewPost, notifyResult } from '@/lib/services/notification-service';
import { postNewJobToTelegram } from '@/lib/services/telegram-service';

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const { type, table, record } = payload;

    if (type === 'INSERT' && table === 'posts' && record.status === 'published') {
      await notifyNewPost({ title: record.title, slug: record.slug, post_type: record.post_type });
      await postNewJobToTelegram({
        title: record.title, slug: record.slug, post_type: record.post_type,
        organization_name: record.organization_name, last_date: record.last_date,
        total_vacancies: record.total_vacancies,
      });
    }

    if (type === 'INSERT' && table === 'results') {
      await notifyResult({ title: record.title, slug: record.slug });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

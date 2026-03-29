// file: app/api/analytics/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    const { data: u } = await supabase.from('users').select('role').eq('auth_id', user.id).single();
    if (u?.role !== 'admin') return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const admin = createAdminClient();
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get('days') || '30');
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

    const [eventsRes, dailyRes] = await Promise.all([
      admin.from('analytics_events').select('event_type, count', { count: 'exact' }).gte('created_at', since),
      admin.from('daily_analytics').select('*').gte('date', since.split('T')[0]).order('date'),
    ]);

    return NextResponse.json({
      success: true,
      data: { events: eventsRes.data, daily: dailyRes.data, total_events: eventsRes.count },
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const admin = createAdminClient();
    const { error } = await admin.from('analytics_events').insert({
      event_type: body.event_type, event_data: body.event_data || {},
      page_url: body.page_url, user_id: body.user_id || null,
    });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

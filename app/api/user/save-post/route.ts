// file: app/api/user/save-post/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    const { data: profile } = await supabase.from('users').select('id').eq('auth_id', user.id).single();
    if (!profile) return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });

    const { post_id } = await request.json();
    const admin = createAdminClient();

    const { data: existing } = await admin.from('saved_posts').select('id').eq('user_id', profile.id).eq('post_id', post_id).single();
    if (existing) {
      await admin.from('saved_posts').delete().eq('id', existing.id);
      return NextResponse.json({ success: true, saved: false });
    } else {
      await admin.from('saved_posts').insert({ user_id: profile.id, post_id });
      return NextResponse.json({ success: true, saved: true });
    }
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

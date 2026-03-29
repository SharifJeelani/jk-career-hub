// file: app/api/auth/ensure-user/route.ts
// Creates user row if missing. Never downgrades an existing admin/editor role.
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const admin = createAdminClient();
    const meta = user.user_metadata || {};

    // Check if user row already exists
    const { data: existing } = await admin
      .from('users')
      .select('*')
      .eq('auth_id', user.id)
      .single();

    if (existing) {
      // Row exists — update name/avatar but NEVER downgrade role
      const { data, error } = await admin
        .from('users')
        .update({
          name: meta.full_name || meta.name || existing.name || user.email?.split('@')[0] || 'User',
          avatar_url: meta.avatar_url || meta.picture || existing.avatar_url || null,
          email: user.email || existing.email,
          is_active: true,
        })
        .eq('auth_id', user.id)
        .select()
        .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ user: data });
    }

    // Row doesn't exist — create it
    const { data, error } = await admin
      .from('users')
      .insert({
        auth_id: user.id,
        email: user.email || '',
        name: meta.full_name || meta.name || user.email?.split('@')[0] || 'User',
        avatar_url: meta.avatar_url || meta.picture || null,
        phone: user.phone || null,
        role: 'user',
        is_active: true,
      })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ user: data });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

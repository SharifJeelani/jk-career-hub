// file: app/api/auth/ensure-user/route.ts
// Called by useAuth when the user row is missing from the DB.
// Uses the service-role client to bypass RLS completely.
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Get the currently logged-in user from the session cookie
    const supabase = createServerSupabaseClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const admin = createAdminClient(); // bypasses RLS
    const meta = user.user_metadata || {};

    // Upsert — create row if missing, update if exists
    const { data, error } = await admin
      .from('users')
      .upsert({
        auth_id: user.id,
        email: user.email || '',
        name: meta.full_name || meta.name || user.email?.split('@')[0] || 'User',
        avatar_url: meta.avatar_url || meta.picture || null,
        phone: user.phone || null,
        role: 'user',
        is_active: true,
      }, {
        onConflict: 'auth_id',
        ignoreDuplicates: false,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ user: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

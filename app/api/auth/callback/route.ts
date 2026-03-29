// file: app/api/auth/callback/route.ts
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/';

  if (code) {
    const supabase = createServerSupabaseClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Get the authenticated user
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const admin = createAdminClient();

        // Check if user row already exists
        const { data: existingUser } = await admin
          .from('users')
          .select('id')
          .eq('auth_id', user.id)
          .single();

        // Create user row if first-time signup
        if (!existingUser) {
          const meta = user.user_metadata || {};
          await admin.from('users').insert({
            auth_id: user.id,
            email: user.email || '',
            full_name: meta.full_name || meta.name || user.email?.split('@')[0] || '',
            avatar_url: meta.avatar_url || meta.picture || '',
            phone: user.phone || '',
            role: 'user',
            is_active: true,
          });
        }
      }

      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}

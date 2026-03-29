// file: app/api/admin/setup/route.ts
// This route promotes the currently logged-in user to super admin
// It only works when there are NO existing admins in the database (first-time setup)
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated. Please login first.' }, { status: 401 });
    }

    const admin = createAdminClient();

    // Only block if a REAL admin exists (has auth_id linked to an actual Google/phone account)
    // Seed-data admins have auth_id = NULL and don't count
    const { data: existingAdmins, error: checkError } = await admin
      .from('users')
      .select('id, auth_id')
      .eq('role', 'admin')
      .not('auth_id', 'is', null)
      .limit(1);

    if (checkError) {
      return NextResponse.json({ error: 'Database error: ' + checkError.message }, { status: 500 });
    }

    if (existingAdmins && existingAdmins.length > 0) {
      return NextResponse.json({ error: 'A real admin account already exists. Use the admin panel to manage roles.' }, { status: 403 });
    }

    // Promote current user to admin
    const { error: updateError } = await admin
      .from('users')
      .update({ role: 'admin' })
      .eq('auth_id', user.id);

    if (updateError) {
      return NextResponse.json({ error: 'Failed to update role: ' + updateError.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: `User ${user.email} has been promoted to Super Admin!`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

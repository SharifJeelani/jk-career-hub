// file: app/admin/layout.tsx
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import AdminLayoutClient from './AdminLayoutClient';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createServerSupabaseClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();

  if (!authUser) {
    redirect('/login?redirect=/admin');
  }

  const { data: userData } = await supabase
    .from('users')
    .select('*')
    .eq('auth_id', authUser.id)
    .single();

  if (!userData || !['admin', 'editor', 'moderator'].includes(userData.role)) {
    redirect('/');
  }

  return (
    <AdminLayoutClient user={userData}>
      {children}
    </AdminLayoutClient>
  );
}

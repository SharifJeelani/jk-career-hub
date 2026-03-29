// file: app/dashboard/layout.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?redirect=/dashboard');

  return (
    <div className="min-h-screen bg-dark-950">
      <DashboardHeader />
      <div className="container-main py-6">
        <main className="w-full">{children}</main>
      </div>
    </div>
  );
}

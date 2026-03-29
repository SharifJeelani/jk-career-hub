// file: app/dashboard/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Bookmark, Bell, FileText, TrendingUp } from 'lucide-react';

export default async function DashboardPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from('users').select('*').eq('auth_id', user!.id).single();

  const { count: savedCount } = await supabase.from('saved_posts').select('*', { count: 'exact', head: true }).eq('user_id', profile?.id);
  const { data: recentNotifs } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back{profile?.name ? `, ${profile.name}` : ''}!</h1>
        <p className="text-dark-400 mt-1">Here&apos;s your career dashboard overview.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/dashboard/saved" className="card hover:border-dark-600 transition-colors">
          <Bookmark className="h-5 w-5 text-primary-400" />
          <p className="text-2xl font-bold mt-2">{savedCount || 0}</p>
          <p className="text-xs text-dark-400">Saved Posts</p>
        </Link>
        <Link href="/dashboard/applications" className="card hover:border-dark-600 transition-colors">
          <FileText className="h-5 w-5 text-green-400" />
          <p className="text-2xl font-bold mt-2">0</p>
          <p className="text-xs text-dark-400">Applications</p>
        </Link>
        <Link href="/dashboard/notifications" className="card hover:border-dark-600 transition-colors">
          <Bell className="h-5 w-5 text-yellow-400" />
          <p className="text-2xl font-bold mt-2">{recentNotifs?.length || 0}</p>
          <p className="text-xs text-dark-400">Notifications</p>
        </Link>
        <div className="card">
          <TrendingUp className="h-5 w-5 text-accent-400" />
          <p className="text-2xl font-bold mt-2">—</p>
          <p className="text-xs text-dark-400">Profile Views</p>
        </div>
      </div>
      {profile && !profile.district && (
        <div className="card border-yellow-500/30 bg-yellow-500/5">
          <p className="text-sm"><strong>Complete your profile</strong> to get personalized job recommendations for your district.</p>
          <Link href="/dashboard/settings" className="btn-primary mt-2 text-sm">Complete Profile</Link>
        </div>
      )}
      {recentNotifs && recentNotifs.length > 0 && (
        <div className="card">
          <h2 className="font-semibold mb-3">Recent Notifications</h2>
          <div className="space-y-2">
            {recentNotifs.map(n => (
              <div key={n.id} className="flex items-start gap-3 py-2 border-b border-dark-800 last:border-0">
                <Bell className="h-4 w-4 text-dark-400 mt-0.5 shrink-0" />
                <div><p className="text-sm font-medium">{n.title}</p><p className="text-xs text-dark-400">{n.message}</p></div>
              </div>
            ))}
          </div>
          <Link href="/dashboard/notifications" className="link text-sm mt-3 inline-block">View all</Link>
        </div>
      )}
    </div>
  );
}

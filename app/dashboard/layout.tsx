// file: app/dashboard/layout.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Home, Bookmark, Bell, Settings, User, FileText } from 'lucide-react';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Overview' },
    { href: '/dashboard/saved', icon: Bookmark, label: 'Saved Posts' },
    { href: '/dashboard/applications', icon: FileText, label: 'Applications' },
    { href: '/dashboard/notifications', icon: Bell, label: 'Notifications' },
    { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="container-main py-6">
        <div className="flex gap-6">
          <aside className="hidden md:block w-56 shrink-0">
            <div className="card sticky top-20 space-y-1">
              <div className="flex items-center gap-2 px-3 py-2 mb-2">
                <div className="h-8 w-8 rounded-full bg-primary-500/20 flex items-center justify-center"><User className="h-4 w-4 text-primary-400" /></div>
                <div className="text-sm font-medium truncate">My Dashboard</div>
              </div>
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-dark-300 hover:text-white hover:bg-dark-700 transition-colors">
                  <item.icon className="h-4 w-4" />{item.label}
                </Link>
              ))}
            </div>
          </aside>
          <main className="flex-1 min-w-0">{children}</main>
        </div>
        {/* Mobile bottom nav for dashboard */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-800 border-t border-dark-700 flex justify-around py-2 z-40">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="flex flex-col items-center gap-0.5 text-xs text-dark-400 hover:text-white">
              <item.icon className="h-5 w-5" />{item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

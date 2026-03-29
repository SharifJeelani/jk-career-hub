// file: app/dashboard/notifications/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Bell } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils/formatters';

export default async function UserNotificationsPage() {
  const supabase = createServerSupabaseClient();
  const { data: notifs } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(50);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Bell className="h-6 w-6" /> Notifications</h1>
      {notifs && notifs.length > 0 ? (
        <div className="space-y-2">
          {notifs.map(n => (
            <div key={n.id} className="card">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary-500/20 flex items-center justify-center shrink-0">
                  <Bell className="h-4 w-4 text-primary-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{n.title}</p>
                  <p className="text-sm text-dark-400 mt-0.5">{n.message}</p>
                  <p className="text-xs text-dark-500 mt-1">{formatRelativeDate(n.created_at)}</p>
                </div>
                {n.link_url && <a href={n.link_url} className="btn-ghost text-xs shrink-0">View</a>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <Bell className="h-12 w-12 mx-auto text-dark-500 mb-3" />
          <h2 className="font-semibold mb-1">No notifications</h2>
          <p className="text-sm text-dark-400">You&apos;re all caught up!</p>
        </div>
      )}
    </div>
  );
}

// file: components/public/NotificationBell.tsx
'use client';
import { useState, useEffect, useRef } from 'react';
import { Bell } from 'lucide-react';
import Link from 'next/link';
import { useNotifications } from '@/lib/hooks/useNotifications';
import { formatRelativeDate } from '@/lib/utils/formatters';

export default function NotificationBell() {
  const { notifications, count } = useNotifications(5);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} className="relative p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700">
        <Bell className="h-5 w-5" />
        {count > 0 && <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-dark-800 border border-dark-700 rounded-xl shadow-xl z-50 overflow-hidden">
          <div className="p-3 border-b border-dark-700 flex justify-between items-center">
            <span className="font-semibold text-sm">Notifications</span>
            <Link href="/dashboard/notifications" className="text-xs text-primary-400" onClick={() => setOpen(false)}>View all</Link>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length > 0 ? notifications.map((n: any) => (
              <div key={n.id} className="px-3 py-2.5 border-b border-dark-800 hover:bg-dark-700/50">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-dark-400 mt-0.5 line-clamp-2">{n.message}</p>
                <p className="text-xs text-dark-500 mt-1">{formatRelativeDate(n.created_at)}</p>
              </div>
            )) : (
              <div className="p-4 text-center text-sm text-dark-400">No notifications</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

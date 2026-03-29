// file: components/admin/AdminHeader.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Bell, Search, LogOut, User, Settings, Menu } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';
import { getInitials } from '@/lib/utils/helpers';

interface AdminHeaderProps {
  user: { name: string | null; email: string | null; avatar_url: string | null; role: string } | null;
  onMobileMenuToggle?: () => void;
}

export default function AdminHeader({ user, onMobileMenuToggle }: AdminHeaderProps) {
  const router = useRouter();
  const supabase = createClient();
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfile(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-dark-700 bg-dark-900/80 backdrop-blur-xl px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-dark-800 text-dark-400"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden lg:flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark-400" />
            <input
              type="text"
              placeholder="Search admin..."
              className="input pl-9 w-64 h-9 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-dark-800 text-dark-400 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-dark-800 transition-colors"
          >
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="" className="h-8 w-8 rounded-full object-cover" />
            ) : (
              <div className="h-8 w-8 rounded-full bg-primary-500/20 flex items-center justify-center text-xs font-medium text-primary-400">
                {getInitials(user?.name || 'A')}
              </div>
            )}
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-dark-200">{user?.name || 'Admin'}</p>
              <p className="text-xs text-dark-500 capitalize">{user?.role}</p>
            </div>
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-dark-700 bg-dark-900 shadow-xl py-1 animate-slide-down">
              <div className="px-4 py-3 border-b border-dark-700">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-dark-400 truncate">{user?.email}</p>
              </div>
              <button
                onClick={() => { router.push('/admin/settings'); setShowProfile(false); }}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-dark-300 hover:bg-dark-800 transition-colors"
              >
                <Settings className="h-4 w-4" /> Settings
              </button>
              <button
                onClick={() => { router.push('/dashboard'); setShowProfile(false); }}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-dark-300 hover:bg-dark-800 transition-colors"
              >
                <User className="h-4 w-4" /> My Profile
              </button>
              <div className="border-t border-dark-700" />
              <button
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-dark-800 transition-colors"
              >
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

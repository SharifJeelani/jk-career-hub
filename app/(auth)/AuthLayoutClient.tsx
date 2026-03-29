'use client';

import { useAuth } from '@/lib/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { LogOut, User } from 'lucide-react';
import Link from 'next/link';

export default function AuthLayoutClient() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <div className="fixed top-14 left-0 right-0 z-40 flex items-center justify-between px-4 py-2 bg-primary-500/10 border-b border-primary-500/20 backdrop-blur-xl">
      <div className="flex items-center gap-2 text-sm">
        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-xs font-bold">
          {user.name?.[0]?.toUpperCase() || 'U'}
        </div>
        <span className="text-primary-300 font-medium">Signed in as {user.name || user.email}</span>
      </div>
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-xs text-dark-400 hover:text-dark-200 flex items-center gap-1">
          <User className="h-3.5 w-3.5" /> Dashboard
        </Link>
        <button
          onClick={handleSignOut}
          className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </div>
  );
}

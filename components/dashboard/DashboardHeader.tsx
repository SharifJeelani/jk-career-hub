'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import {
  Home, Bookmark, Bell, Settings, LogOut,
  Shield, User, ChevronDown, Menu, X, FileText
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils/helpers';

const navItems = [
  { href: '/dashboard',                   icon: Home,     label: 'Overview' },
  { href: '/dashboard/saved',             icon: Bookmark, label: 'Saved' },
  { href: '/dashboard/applications',      icon: FileText, label: 'Applications' },
  { href: '/dashboard/notifications',     icon: Bell,     label: 'Notifications' },
  { href: '/dashboard/settings',          icon: Settings, label: 'Settings' },
];

export default function DashboardHeader() {
  const { user, authUser, signOut, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleSignOut = async () => {
    setProfileOpen(false);
    await signOut();
    router.push('/');
    router.refresh();
  };

  const displayName = user?.name || authUser?.user_metadata?.full_name || authUser?.email?.split('@')[0] || 'User';
  const avatarUrl = user?.avatar_url || authUser?.user_metadata?.avatar_url;
  const initials = displayName[0]?.toUpperCase() || 'U';

  return (
    <>
      <header className="sticky top-0 z-50 glass safe-top border-b border-dark-800/50">
        <div className="container-main">
          <div className="flex h-16 items-center justify-between gap-4">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
              <div className="h-9 w-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                JK
              </div>
              <span className="text-base font-bold text-gradient hidden sm:block">JK Career Hub</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all',
                      isActive ? 'text-primary-300 bg-primary-500/10' : 'text-dark-400 hover:text-dark-100 hover:bg-dark-800/60'
                    )}>
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Admin Panel button */}
              {isAdmin && (
                <Link href="/admin"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all">
                  <Shield className="h-3.5 w-3.5" />
                  Admin Panel
                </Link>
              )}

              {/* Profile dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-dark-800/60 transition-all"
                >
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-primary-500/30" />
                  ) : (
                    <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                      {initials}
                    </div>
                  )}
                  <ChevronDown className={cn("h-3.5 w-3.5 text-dark-400 transition-transform hidden sm:block", profileOpen && "rotate-180")} />
                </button>

                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-dark-700/50 bg-dark-900/95 backdrop-blur-xl shadow-2xl py-2 z-50">
                      {/* User info */}
                      <div className="px-4 py-3 border-b border-dark-700/50">
                        <p className="text-sm font-semibold truncate">{displayName}</p>
                        <p className="text-xs text-dark-500 truncate">{authUser?.email}</p>
                        {isAdmin && (
                          <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-full">
                            <Shield className="h-2.5 w-2.5" /> Admin
                          </span>
                        )}
                      </div>

                      <Link href="/" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-300 hover:bg-dark-800/60 transition-colors">
                        <Home className="h-4 w-4" /> Back to Home
                      </Link>

                      {isAdmin && (
                        <Link href="/admin" onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-amber-400 hover:bg-amber-500/10 transition-colors">
                          <Shield className="h-4 w-4" /> Admin Panel
                        </Link>
                      )}

                      <div className="border-t border-dark-700/50 mt-1 pt-1">
                        <button onClick={handleSignOut}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors rounded-b-xl">
                          <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Mobile menu toggle */}
              <button onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-dark-800/60 text-dark-400 transition-all">
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-dark-800/50 bg-dark-900/95 backdrop-blur-xl">
            <nav className="container-main py-3 space-y-1">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                    pathname === item.href ? 'bg-primary-500/10 text-primary-300' : 'text-dark-300 hover:bg-dark-800/60'
                  )}>
                  <item.icon className="h-4 w-4" />{item.label}
                </Link>
              ))}
              {isAdmin && (
                <Link href="/admin" onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-amber-300 bg-amber-500/10">
                  <Shield className="h-4 w-4" /> Admin Panel
                </Link>
              )}
              <button onClick={handleSignOut}
                className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

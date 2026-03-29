'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Search, Bell, User, Menu, X, LogOut, ChevronDown, Headphones, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';
import { useAuth } from '@/lib/hooks/useAuth';
import type { Menu as MenuType } from '@/lib/types/database';

interface HeaderProps {
  menus: MenuType[];
  siteName: string;
  isLoggedIn: boolean;
}

export default function Header({ menus, siteName, isLoggedIn }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, isLoading: authLoading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // Navigation loading indicator
  useEffect(() => {
    setIsNavigating(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleNavClick = () => {
    setIsNavigating(true);
  };

  const headerMenus = menus
    .filter((m) => m.location === 'header' && !m.parent_id)
    .sort((a, b) => a.display_order - b.display_order);

  const handleSignOut = async () => {
    setProfileOpen(false);
    await signOut();
    router.push('/');
    router.refresh(); // re-render server components so isLoggedIn updates
  };

  const defaultNavItems = [
    { label: 'Home', href: '/', icon: '🏠' },
    { label: 'Jobs', href: '/jobs', icon: '💼' },
    { label: 'Admissions', href: '/admissions', icon: '🎓' },
    { label: 'Results', href: '/results', icon: '📊' },
    { label: 'Exams', href: '/entrance-exams', icon: '📝' },
  ];

  const navItems = headerMenus.length > 0
    ? headerMenus.map(item => ({ label: item.label, href: item.link_value || '/', icon: null, badge: item.badge_text }))
    : defaultNavItems.map(item => ({ ...item, badge: null }));

  return (
    <>
      {/* Navigation Progress Bar */}
      {isNavigating && (
        <div className="fixed top-0 left-0 right-0 z-[100] h-0.5">
          <div className="h-full bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 animate-progress"
               style={{ animation: 'progress 2s ease-in-out infinite' }} />
        </div>
      )}

      <header className="sticky top-0 z-50 glass safe-top">
        <div className="container-main">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0" onClick={handleNavClick}>
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary-500/20">
                JK
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold text-gradient">{siteName}</span>
                <p className="text-[10px] text-dark-500 -mt-0.5 tracking-wide">JOBS · ADMISSIONS · EXAMS</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={cn(
                      'relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'text-primary-300 bg-primary-500/10'
                        : 'text-dark-400 hover:text-dark-100 hover:bg-dark-800/60'
                    )}
                  >
                    {item.label}
                    {item.badge && (
                      <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold">
                        {item.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-primary-400" />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/blog"
                onClick={handleNavClick}
                className={cn(
                  'px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                  pathname.startsWith('/blog')
                    ? 'text-primary-300 bg-primary-500/10'
                    : 'text-dark-400 hover:text-dark-100 hover:bg-dark-800/60'
                )}
              >
                Blog
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5">
              {/* Guidance CTA - Desktop */}
              <Link
                href="/guidance"
                className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold text-amber-900 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' }}
              >
                <Headphones className="h-4 w-4" />
                <span>Get Guidance</span>
              </Link>

              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-xl hover:bg-dark-800/60 text-dark-400 hover:text-dark-200 transition-all"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* User Section — use client-side user for real-time auth state */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-dark-800/60 transition-all"
                  >
                    {user?.avatar_url ? (
                      <img src={user.avatar_url} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-primary-500/30" />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-xs font-bold text-white">
                        {user?.name?.[0]?.toUpperCase() || 'U'}
                      </div>
                    )}
                    <ChevronDown className={cn("h-3.5 w-3.5 text-dark-400 transition-transform hidden sm:block", profileOpen && "rotate-180")} />
                  </button>

                  {profileOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                      <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-dark-700/50 bg-dark-900/95 backdrop-blur-xl shadow-2xl py-2 z-50 animate-slide-down">
                        <div className="px-4 py-3 border-b border-dark-700/50">
                          <p className="text-sm font-semibold">{user?.name || 'User'}</p>
                          <p className="text-xs text-dark-500 truncate">{user?.email}</p>
                        </div>
                        <Link href="/dashboard" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-300 hover:bg-dark-800/60 transition-colors">
                          <User className="h-4 w-4" /> Dashboard
                        </Link>
                        <Link href="/dashboard/saved" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-dark-300 hover:bg-dark-800/60 transition-colors">
                          <Bell className="h-4 w-4" /> Saved & Notifications
                        </Link>
                        {(user?.role === 'admin' || user?.role === 'editor' || user?.role === 'moderator') && (
                          <Link href="/admin" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-primary-400 hover:bg-dark-800/60 transition-colors">
                            <span className="text-xs">⚙️</span> Admin Panel
                          </Link>
                        )}
                        <div className="border-t border-dark-700/50 mt-1 pt-1">
                          <button
                            onClick={handleSignOut}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors rounded-b-xl"
                          >
                            <LogOut className="h-4 w-4" /> Sign Out
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link href="/login" className="btn-primary text-xs py-2 px-4" onClick={handleNavClick}>
                  Sign In
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl hover:bg-dark-800/60 text-dark-400 transition-all"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-dark-800/50 bg-dark-900/95 backdrop-blur-xl animate-slide-down">
            <nav className="container-main py-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => { setMobileMenuOpen(false); handleNavClick(); }}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                    pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
                      ? 'bg-primary-500/10 text-primary-300'
                      : 'text-dark-300 hover:bg-dark-800/60'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/blog"
                onClick={() => { setMobileMenuOpen(false); handleNavClick(); }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-dark-300 hover:bg-dark-800/60"
              >
                Blog
              </Link>
              <Link
                href="/guidance"
                onClick={() => { setMobileMenuOpen(false); handleNavClick(); }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-amber-300 bg-amber-500/10"
              >
                <Headphones className="h-4 w-4" /> Get Guidance
              </Link>
              {!user && (
                <Link
                  href="/login"
                  onClick={() => { setMobileMenuOpen(false); handleNavClick(); }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-primary-400"
                >
                  Sign In / Register
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
          <div className="container-main pt-24" onClick={(e) => e.stopPropagation()}>
            <div className="bg-dark-900/95 backdrop-blur-2xl rounded-2xl border border-dark-700/50 p-5 shadow-2xl max-w-2xl mx-auto glow-primary">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-dark-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search jobs, admissions, exams, results..."
                  className="input pl-12 py-4 text-base rounded-xl"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const q = (e.target as HTMLInputElement).value;
                      if (q.trim()) window.location.href = `/search?q=${encodeURIComponent(q)}`;
                    }
                    if (e.key === 'Escape') setSearchOpen(false);
                  }}
                />
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs text-dark-500">Popular:</span>
                {['JKSSB', 'JKPSC', 'KU Admissions', 'JK Police'].map(q => (
                  <button key={q} onClick={() => window.location.href = `/search?q=${encodeURIComponent(q)}`} className="text-xs px-2.5 py-1 rounded-lg bg-dark-800 text-dark-400 hover:text-dark-200 hover:bg-dark-700 transition-colors">{q}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CSS for progress bar */}
      <style jsx global>{`
        @keyframes progress {
          0% { width: 0; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        .animate-progress {
          animation: progress 2s ease-in-out;
        }
      `}</style>
    </>
  );
}

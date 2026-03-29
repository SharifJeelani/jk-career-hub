'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Briefcase, Headphones, Trophy, User, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';
import { useAuth } from '@/lib/hooks/useAuth';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard') || pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/onboarding')) return null;

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Jobs', href: '/jobs', icon: Briefcase },
    { label: 'Guidance', href: '/guidance', icon: Headphones, special: true },
    { label: 'Results', href: '/results', icon: Trophy },
    { label: user ? 'Profile' : 'Login', href: user ? '/dashboard' : '/login', icon: user ? User : LogIn },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden glass safe-bottom">
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);
          const Icon = item.icon;

          if (item.special) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center -mt-5"
              >
                <div className="h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30 text-amber-900"
                     style={{ background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' }}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold mt-1 text-amber-400">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 w-full h-full transition-all duration-200',
                isActive ? 'text-primary-400' : 'text-dark-500'
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "scale-110")} />
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && <span className="h-0.5 w-4 rounded-full bg-primary-400 -mb-1" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
// file: components/admin/AdminSidebar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/helpers';
import {
  LayoutDashboard, FileText, Building2, BookOpen, FileQuestion,
  Trophy, Bell, Users, Image, PenTool, Globe, Menu as MenuIcon,
  MessageSquare, HelpCircle, Star, Settings, BarChart3, Zap,
  CreditCard, DollarSign, ChevronLeft, ChevronRight, GraduationCap,
  Calendar,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Posts', href: '/admin/posts', icon: FileText },
  { label: 'Organizations', href: '/admin/organizations', icon: Building2 },
  { label: 'Syllabus', href: '/admin/syllabus', icon: BookOpen },
  { label: 'Previous Papers', href: '/admin/previous-papers', icon: FileQuestion },
  { label: 'Results', href: '/admin/results', icon: Trophy },
  { label: 'divider', href: '', icon: null },
  { label: 'Banners', href: '/admin/banners', icon: Image },
  { label: 'Blog', href: '/admin/blog', icon: PenTool },
  { label: 'Pages', href: '/admin/pages', icon: Globe },
  { label: 'Menus', href: '/admin/menus', icon: MenuIcon },
  { label: 'FAQs', href: '/admin/faqs', icon: HelpCircle },
  { label: 'Testimonials', href: '/admin/testimonials', icon: Star },
  { label: 'divider', href: '', icon: null },
  { label: 'Notifications', href: '/admin/notifications', icon: Bell },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Contacts', href: '/admin/contacts', icon: MessageSquare },
  { label: 'Services', href: '/admin/services', icon: GraduationCap },
  { label: 'divider', href: '', icon: null },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Revenue', href: '/admin/revenue', icon: DollarSign },
  { label: 'Automations', href: '/admin/automations', icon: Zap },
  { label: 'divider', href: '', icon: null },
  { label: 'Calendar', href: '/admin/calendar', icon: Calendar },
  { label: 'Payments', href: '/admin/payments', icon: CreditCard },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-dark-900 border-r border-dark-700 transition-all duration-300 flex flex-col',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-dark-700">
        {!collapsed && (
          <Link href="/admin" className="text-lg font-bold text-gradient truncate">
            JK Career Hub
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-dark-800 text-dark-400 hover:text-dark-200 transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar py-2 px-2">
        {navItems.map((item, i) => {
          if (item.label === 'divider') {
            return <div key={i} className="my-2 border-t border-dark-800" />;
          }

          const Icon = item.icon!;
          const isActive = pathname === item.href ||
            (item.href !== '/admin' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors mb-0.5',
                isActive
                  ? 'bg-primary-500/10 text-primary-400'
                  : 'text-dark-400 hover:bg-dark-800 hover:text-dark-200'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="h-4.5 w-4.5 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-dark-700 p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-dark-400 hover:bg-dark-800 hover:text-dark-200 transition-colors"
        >
          <Globe className="h-4.5 w-4.5 flex-shrink-0" />
          {!collapsed && <span>View Site</span>}
        </Link>
      </div>
    </aside>
  );
}

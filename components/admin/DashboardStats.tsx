// file: components/admin/DashboardStats.tsx
'use client';

import { FileText, Building2, Users, Eye, TrendingUp, Clock, AlertTriangle, BarChart3 } from 'lucide-react';
import { formatNumber } from '@/lib/utils/formatters';

interface DashboardStatsProps {
  stats: {
    total_posts: number;
    active_posts: number;
    total_organizations: number;
    total_users: number;
    total_views: number;
    posts_this_month: number;
    users_this_month: number;
    closing_soon: number;
  };
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  const cards = [
    {
      label: 'Total Posts',
      value: stats.total_posts,
      icon: FileText,
      color: 'text-primary-400',
      bg: 'bg-primary-500/10',
    },
    {
      label: 'Active Posts',
      value: stats.active_posts,
      icon: TrendingUp,
      color: 'text-accent-400',
      bg: 'bg-accent-500/10',
    },
    {
      label: 'Organizations',
      value: stats.total_organizations,
      icon: Building2,
      color: 'text-secondary-400',
      bg: 'bg-secondary-500/10',
    },
    {
      label: 'Total Users',
      value: stats.total_users,
      icon: Users,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
    },
    {
      label: 'Total Views',
      value: stats.total_views,
      icon: Eye,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      label: 'Posts This Month',
      value: stats.posts_this_month,
      icon: BarChart3,
      color: 'text-orange-400',
      bg: 'bg-orange-500/10',
    },
    {
      label: 'New Users This Month',
      value: stats.users_this_month,
      icon: Users,
      color: 'text-pink-400',
      bg: 'bg-pink-500/10',
    },
    {
      label: 'Closing Soon',
      value: stats.closing_soon,
      icon: stats.closing_soon > 0 ? AlertTriangle : Clock,
      color: stats.closing_soon > 0 ? 'text-yellow-400' : 'text-dark-400',
      bg: stats.closing_soon > 0 ? 'bg-yellow-500/10' : 'bg-dark-800',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="card flex items-center gap-4">
            <div className={`rounded-lg p-2.5 ${card.bg}`}>
              <Icon className={`h-5 w-5 ${card.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold">{formatNumber(card.value)}</p>
              <p className="text-xs text-dark-400">{card.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

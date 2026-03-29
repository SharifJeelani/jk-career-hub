// file: app/admin/revenue/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Users, CreditCard, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';

interface Subscription {
  id: string;
  plan: string;
  amount: number;
  user_id: string | null;
  payment_id: string | null;
  starts_at: string;
  expires_at: string;
  is_active: boolean;
  created_at: string;
}

export default function RevenuePage() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRevenue();
  }, []);

  const fetchRevenue = async () => {
    setLoading(true);
    const res = await fetch('/api/payments/subscriptions');
    if (res.ok) {
      const data = await res.json();
      setSubs(data.data || []);
    }
    setLoading(false);
  };

  const totalRevenue = subs.reduce((sum, s) => sum + (s.amount || 0), 0);
  const activeCount = subs.filter(s => s.is_active).length;
  const thisMonth = subs.filter(s => {
    const d = new Date(s.created_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const planColors: Record<string, string> = {
    premium: 'badge-primary',
    vip: 'badge-gold',
    free: 'badge-info',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Revenue</h1>
          <p className="text-dark-400 text-sm mt-1">Subscriptions & payment tracking</p>
        </div>
        <button onClick={fetchRevenue} className="btn-secondary gap-2">
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Active Subscribers', value: activeCount, icon: Users, color: 'text-primary-400', bg: 'bg-primary-500/10' },
          { label: 'New This Month', value: thisMonth, icon: TrendingUp, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
          { label: 'Total Orders', value: subs.length, icon: CreditCard, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        ].map((stat) => (
          <div key={stat.label} className="card-static">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-dark-400">{stat.label}</p>
              <div className={`h-9 w-9 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`h-4.5 w-4.5 ${stat.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Subscriptions Table */}
      <div className="card-static">
        <h2 className="font-semibold mb-4">Recent Subscriptions</h2>
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}
          </div>
        ) : subs.length === 0 ? (
          <div className="text-center py-12 text-dark-400">
            <CreditCard className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No subscriptions yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-700">
                  <th className="text-left py-3 text-dark-400 font-medium">Plan</th>
                  <th className="text-left py-3 text-dark-400 font-medium">Amount</th>
                  <th className="text-left py-3 text-dark-400 font-medium">Status</th>
                  <th className="text-left py-3 text-dark-400 font-medium">Expires</th>
                  <th className="text-left py-3 text-dark-400 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-800">
                {subs.slice(0, 20).map((sub) => (
                  <tr key={sub.id} className="hover:bg-dark-800/40 transition-colors">
                    <td className="py-3">
                      <span className={planColors[sub.plan] || 'badge-info'}>{sub.plan}</span>
                    </td>
                    <td className="py-3 font-medium text-emerald-400">₹{sub.amount}</td>
                    <td className="py-3">
                      <span className={sub.is_active ? 'badge-success' : 'badge-danger'}>
                        {sub.is_active ? 'Active' : 'Expired'}
                      </span>
                    </td>
                    <td className="py-3 text-dark-400">{new Date(sub.expires_at).toLocaleDateString('en-IN')}</td>
                    <td className="py-3 text-dark-400">{new Date(sub.created_at).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

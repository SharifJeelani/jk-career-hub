// file: app/admin/analytics/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Eye, Users } from 'lucide-react';
import { BarChartWidget, LineChartWidget, PieChartWidget } from '@/components/admin/ChartWidgets';

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/analytics?days=${days}`).then(r => r.json()).then(d => {
      setData(d.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [days]);

  const dailyData = data?.daily?.map((d: any) => ({
    name: new Date(d.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    views: d.page_views || 0,
    visitors: d.unique_visitors || 0,
  })) || [];

  const eventTypes = data?.events?.reduce((acc: any, e: any) => {
    const type = e.event_type || 'unknown';
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const eventData = Object.entries(eventTypes).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><BarChart3 className="h-6 w-6" /> Analytics</h1>
        <select className="input w-auto" value={days} onChange={e => setDays(parseInt(e.target.value))}>
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center text-dark-400 py-12">Loading analytics...</div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card">
              <Eye className="h-5 w-5 text-primary-400" />
              <p className="text-2xl font-bold mt-2">{data?.total_events || 0}</p>
              <p className="text-xs text-dark-400">Total Events</p>
            </div>
            <div className="card">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <p className="text-2xl font-bold mt-2">{dailyData.reduce((s: number, d: any) => s + d.views, 0)}</p>
              <p className="text-xs text-dark-400">Page Views</p>
            </div>
            <div className="card">
              <Users className="h-5 w-5 text-accent-400" />
              <p className="text-2xl font-bold mt-2">{dailyData.reduce((s: number, d: any) => s + d.visitors, 0)}</p>
              <p className="text-xs text-dark-400">Unique Visitors</p>
            </div>
            <div className="card">
              <BarChart3 className="h-5 w-5 text-yellow-400" />
              <p className="text-2xl font-bold mt-2">{Object.keys(eventTypes).length}</p>
              <p className="text-xs text-dark-400">Event Types</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <LineChartWidget data={dailyData} title="Daily Page Views" xKey="name" yKey="views" />
            <BarChartWidget data={dailyData} title="Daily Visitors" xKey="name" yKey="visitors" />
          </div>

          {eventData.length > 0 && (
            <PieChartWidget data={eventData} title="Events by Type" />
          )}
        </>
      )}
    </div>
  );
}

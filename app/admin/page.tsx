// file: app/admin/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import DashboardStats from '@/components/admin/DashboardStats';
import Link from 'next/link';
import { Plus, FileText, Building2, Bell, Eye } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils/formatters';

export default async function AdminDashboardPage() {
  const supabase = createServerSupabaseClient();

  // Fetch dashboard stats
  const { data: statsData } = await supabase.rpc('get_dashboard_stats');
  const stats = statsData || {
    total_posts: 0,
    active_posts: 0,
    total_organizations: 0,
    total_users: 0,
    total_views: 0,
    posts_this_month: 0,
    users_this_month: 0,
    closing_soon: 0,
  };

  // Fetch recent posts
  const { data: recentPosts } = await supabase
    .from('posts')
    .select('id, title, slug, post_type, status, created_at, view_count')
    .order('created_at', { ascending: false })
    .limit(5);

  // Fetch recent contacts
  const { data: recentContacts } = await supabase
    .from('contacts')
    .select('id, name, subject, status, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-dark-400 text-sm">Welcome back to the admin panel</p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary">
          <Plus className="h-4 w-4" /> New Post
        </Link>
      </div>

      <DashboardStats stats={stats} />

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'New Post', href: '/admin/posts/new', icon: FileText, color: 'bg-primary-500/10 text-primary-400' },
          { label: 'Add Org', href: '/admin/organizations', icon: Building2, color: 'bg-secondary-500/10 text-secondary-400' },
          { label: 'Send Notification', href: '/admin/notifications/send', icon: Bell, color: 'bg-accent-500/10 text-accent-400' },
          { label: 'View Site', href: '/', icon: Eye, color: 'bg-purple-500/10 text-purple-400' },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="card flex items-center gap-3 hover:border-dark-500 transition-colors"
            >
              <div className={`rounded-lg p-2 ${action.color}`}>
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium">{action.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent Posts</h2>
            <Link href="/admin/posts" className="text-sm link">View All</Link>
          </div>
          <div className="space-y-3">
            {recentPosts?.map((post) => (
              <Link
                key={post.id}
                href={`/admin/posts/${post.id}/edit`}
                className="flex items-center justify-between py-2 hover:bg-dark-800/50 rounded-lg px-2 -mx-2 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{post.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="badge-info text-xs">{post.post_type}</span>
                    <span className={`badge text-xs ${post.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                      {post.status}
                    </span>
                  </div>
                </div>
                <div className="text-right ml-4 flex-shrink-0">
                  <p className="text-xs text-dark-400">{formatRelativeDate(post.created_at)}</p>
                  <p className="text-xs text-dark-500">{post.view_count} views</p>
                </div>
              </Link>
            )) || (
              <p className="text-sm text-dark-400">No posts yet</p>
            )}
          </div>
        </div>

        {/* Recent Contacts */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent Inquiries</h2>
            <Link href="/admin/contacts" className="text-sm link">View All</Link>
          </div>
          <div className="space-y-3">
            {recentContacts?.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between py-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{contact.name}</p>
                  <p className="text-xs text-dark-400 truncate">{contact.subject || 'No subject'}</p>
                </div>
                <div className="text-right ml-4 flex-shrink-0">
                  <span className={`badge text-xs ${contact.status === 'new' ? 'badge-warning' : 'badge-success'}`}>
                    {contact.status}
                  </span>
                  <p className="text-xs text-dark-500 mt-0.5">{formatRelativeDate(contact.created_at)}</p>
                </div>
              </div>
            )) || (
              <p className="text-sm text-dark-400">No inquiries yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

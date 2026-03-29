// file: app/admin/posts/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus, FileText } from 'lucide-react';
import { POST_TYPE_LABELS, POST_STATUS_LABELS } from '@/lib/types/common';
import type { PostType, PostStatus } from '@/lib/types/common';
import { formatDate, formatRelativeDate } from '@/lib/utils/formatters';
import { getStatusColor } from '@/lib/utils/helpers';

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: { type?: string; status?: string; page?: string };
}) {
  const supabase = createServerSupabaseClient();
  const page = parseInt(searchParams.page || '1');
  const limit = 20;
  const offset = (page - 1) * limit;

  let query = supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug)', { count: 'exact' });

  if (searchParams.type) query = query.eq('post_type', searchParams.type);
  if (searchParams.status) query = query.eq('status', searchParams.status);

  query = query
    .order('is_pinned', { ascending: false })
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  const { data: posts, count } = await query;
  const totalPages = Math.ceil((count || 0) / limit);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="h-6 w-6" /> Posts
          </h1>
          <p className="text-dark-400 text-sm">{count || 0} total posts</p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary">
          <Plus className="h-4 w-4" /> New Post
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Link
          href="/admin/posts"
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
            !searchParams.type ? 'bg-primary-500/10 text-primary-400' : 'text-dark-400 hover:bg-dark-800'
          }`}
        >
          All Types
        </Link>
        {Object.entries(POST_TYPE_LABELS).map(([val, label]) => (
          <Link
            key={val}
            href={`/admin/posts?type=${val}`}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
              searchParams.type === val ? 'bg-primary-500/10 text-primary-400' : 'text-dark-400 hover:bg-dark-800'
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Posts Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700">
                <th className="text-left py-3 px-4 font-medium text-dark-400">Post</th>
                <th className="text-left py-3 px-4 font-medium text-dark-400">Type</th>
                <th className="text-left py-3 px-4 font-medium text-dark-400">Status</th>
                <th className="text-left py-3 px-4 font-medium text-dark-400">Last Date</th>
                <th className="text-right py-3 px-4 font-medium text-dark-400">Views</th>
                <th className="text-right py-3 px-4 font-medium text-dark-400">Created</th>
                <th className="text-right py-3 px-4 font-medium text-dark-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts?.map((post) => (
                <tr key={post.id} className="border-b border-dark-800 hover:bg-dark-800/50">
                  <td className="py-3 px-4">
                    <div className="max-w-xs">
                      <p className="font-medium truncate">{post.title}</p>
                      <p className="text-xs text-dark-400">
                        {(post.organization as { name: string } | null)?.name || 'No org'}
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="badge-info text-xs">
                      {POST_TYPE_LABELS[post.post_type as PostType] || post.post_type}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`badge text-xs ${getStatusColor(post.status)}`}>
                      {POST_STATUS_LABELS[post.status as PostStatus] || post.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-dark-300">
                    {post.last_date ? formatDate(post.last_date) : '—'}
                  </td>
                  <td className="py-3 px-4 text-right text-xs">{post.view_count}</td>
                  <td className="py-3 px-4 text-right text-xs text-dark-400">
                    {formatRelativeDate(post.created_at)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link href={`/admin/posts/${post.id}/edit`} className="btn-ghost text-xs">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
              {(!posts || posts.length === 0) && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-dark-400">
                    No posts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={`/admin/posts?page=${p}${searchParams.type ? `&type=${searchParams.type}` : ''}`}
              className={`px-3 py-1.5 rounded-lg text-sm ${
                p === page ? 'bg-primary-500 text-white' : 'text-dark-400 hover:bg-dark-800'
              }`}
            >
              {p}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

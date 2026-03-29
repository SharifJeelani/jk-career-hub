// file: app/admin/blog/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { BookOpen, Plus } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

export default async function AdminBlogPage() {
  const supabase = createServerSupabaseClient();
  const { data: posts } = await supabase.from('blog_posts').select('*, author:users(id, name)').order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><BookOpen className="h-6 w-6" /> Blog Posts</h1>
        <Link href="/admin/blog/new/edit" className="btn-primary"><Plus className="h-4 w-4" /> New Post</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-dark-700">
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Title</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Author</th>
            <th className="text-center py-3 px-4 text-dark-400 font-medium">Status</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Date</th>
            <th className="text-right py-3 px-4 text-dark-400 font-medium">Actions</th>
          </tr></thead>
          <tbody>
            {posts?.map((p) => (
              <tr key={p.id} className="border-b border-dark-800 hover:bg-dark-800/50">
                <td className="py-3 px-4 font-medium">{p.title}</td>
                <td className="py-3 px-4 text-dark-400">{(p.author as {name:string}|null)?.name || '—'}</td>
                <td className="py-3 px-4 text-center">
                  <span className={`text-xs px-2 py-0.5 rounded ${p.is_published ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {p.is_published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="py-3 px-4 text-dark-400">{formatDate(p.created_at)}</td>
                <td className="py-3 px-4 text-right"><Link href={`/admin/blog/${p.id}/edit`} className="btn-ghost text-xs">Edit</Link></td>
              </tr>
            ))}
            {(!posts || posts.length === 0) && <tr><td colSpan={5} className="py-8 text-center text-dark-400">No blog posts yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

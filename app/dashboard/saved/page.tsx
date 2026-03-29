// file: app/dashboard/saved/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';

export default async function SavedPostsPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from('users').select('id').eq('auth_id', user!.id).single();
  const { data: saved } = await supabase.from('saved_posts').select('*, post:posts(id, title, slug, post_type, organization:organizations(name))').eq('user_id', profile?.id).order('created_at', { ascending: false });

  const getTypeUrl = (type: string, slug: string) => {
    const map: Record<string, string> = { job: '/jobs', admission: '/admissions', entrance_exam: '/entrance-exams', scholarship: '/scholarships' };
    return `${map[type] || '/jobs'}/${slug}`;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Bookmark className="h-6 w-6" /> Saved Posts</h1>
      {saved && saved.length > 0 ? (
        <div className="space-y-3">
          {saved.map((s: any) => (
            <Link key={s.id} href={getTypeUrl(s.post?.post_type, s.post?.slug)} className="card block hover:border-dark-600 transition-colors">
              <span className="badge-info text-xs">{s.post?.post_type?.replace(/_/g, ' ')}</span>
              <h2 className="font-semibold mt-1">{s.post?.title}</h2>
              <p className="text-sm text-dark-400">{s.post?.organization?.name}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <Bookmark className="h-12 w-12 mx-auto text-dark-500 mb-3" />
          <h2 className="font-semibold mb-1">No saved posts yet</h2>
          <p className="text-sm text-dark-400">Browse jobs and save the ones you&apos;re interested in.</p>
          <Link href="/jobs" className="btn-primary mt-4">Browse Jobs</Link>
        </div>
      )}
    </div>
  );
}

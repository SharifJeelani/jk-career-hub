// file: app/(public)/entrance-exams/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import PostCard from '@/components/public/PostCard';
import { FileText } from 'lucide-react';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = genMeta({ title: 'Entrance Exams in J&K', url: '/entrance-exams' });
export const revalidate = 60;

export default async function EntranceExamsPage() {
  const supabase = createAdminClient();
  const { data: posts } = await supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug, logo_url)')
    .eq('post_type', 'entrance_exam')
    .neq('status', 'draft')
    .order('exam_date', { ascending: true, nullsFirst: false })
    .order('created_at', { ascending: false })
    .limit(50);

  return (
    <div className="container-main py-6">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-6">
        <FileText className="h-6 w-6 text-orange-400" /> Entrance Exams
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts?.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
      {(!posts || posts.length === 0) && (
        <p className="text-dark-400 text-center py-16">No entrance exams listed yet.</p>
      )}
    </div>
  );
}

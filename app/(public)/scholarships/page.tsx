// file: app/(public)/scholarships/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import PostCard from '@/components/public/PostCard';
import { Award } from 'lucide-react';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = genMeta({ title: 'Scholarships for J&K Students', url: '/scholarships' });
export const revalidate = 60;

export default async function ScholarshipsPage() {
  const supabase = createAdminClient();
  const { data: posts } = await supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug, logo_url)')
    .eq('post_type', 'scholarship')
    .neq('status', 'draft')
    .order('created_at', { ascending: false })
    .limit(50);

  return (
    <div className="container-main py-6">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-2">
        <Award className="h-6 w-6 text-green-400" /> Scholarships
      </h1>
      <p className="text-dark-400 text-sm mb-6">Find scholarships available for J&K students</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts?.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
      {(!posts || posts.length === 0) && (
        <p className="text-dark-400 text-center py-16">No scholarships listed yet.</p>
      )}
    </div>
  );
}

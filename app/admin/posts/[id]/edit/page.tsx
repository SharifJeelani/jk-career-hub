// file: app/admin/posts/[id]/edit/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import PostForm from '@/components/admin/PostForm';

export default async function EditPostPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createServerSupabaseClient();
  const { data: post } = await supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug)')
    .eq('id', params.id)
    .single();

  if (!post) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Edit Post</h1>
      <PostForm post={post} mode="edit" />
    </div>
  );
}

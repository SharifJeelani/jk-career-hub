// file: app/(public)/blog/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import Link from 'next/link';
import { ChevronRight, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

export const metadata = { title: 'Blog - JK Career Hub', description: 'Career tips, exam preparation guides, and latest updates for J&K aspirants.' };

export default async function BlogPage() {
  const supabase = createAdminClient();
  const { data: posts } = await supabase.from('blog_posts').select('*, author:users(id, name, avatar_url)').eq('is_published', true).order('published_at', { ascending: false });

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">Blog</span>
      </nav>
      <h1 className="text-2xl font-bold mb-6">Blog & Career Tips</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts?.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="card group hover:border-dark-600 transition-colors overflow-hidden">
            {post.cover_image_url && (
              <div className="aspect-video -mx-4 -mt-4 mb-4 overflow-hidden bg-dark-800">
                <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
            )}
            {post.category && <span className="badge-info text-xs">{post.category}</span>}
            <h2 className="font-semibold mt-2 group-hover:text-primary-400 transition-colors line-clamp-2">{post.title}</h2>
            {post.excerpt && <p className="text-sm text-dark-400 mt-2 line-clamp-3">{post.excerpt}</p>}
            <div className="flex items-center gap-3 mt-3 text-xs text-dark-400">
              <span>{(post.author as {name:string}|null)?.name}</span>
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(post.published_at)}</span>
            </div>
          </Link>
        ))}
        {(!posts || posts.length === 0) && <div className="col-span-full text-center text-dark-400 py-12">No blog posts yet.</div>}
      </div>
    </div>
  );
}

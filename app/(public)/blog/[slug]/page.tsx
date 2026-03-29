// file: app/(public)/blog/[slug]/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Calendar, User, ArrowLeft } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();
  const { data: post } = await supabase.from('blog_posts').select('*, author:users(id, name, avatar_url)').eq('slug', params.slug).eq('is_published', true).single();
  if (!post) notFound();

  const tags = (post.tags as string[]) || [];
  const { data: related } = await supabase.from('blog_posts').select('id, title, slug, cover_image_url, published_at').eq('is_published', true).neq('id', post.id).eq('category', post.category || '').limit(3);

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <Link href="/blog" className="hover:text-dark-200">Blog</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300 truncate">{post.title}</span>
      </nav>
      <article className="max-w-3xl mx-auto">
        {post.cover_image_url && (
          <div className="aspect-video rounded-lg overflow-hidden bg-dark-800 mb-6">
            <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="space-y-4">
          {post.category && <span className="badge-info text-xs">{post.category}</span>}
          <h1 className="text-3xl font-bold">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-dark-400">
            <span className="flex items-center gap-1"><User className="h-4 w-4" />{(post.author as {name:string}|null)?.name}</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(post.published_at)}</span>
          </div>
          {post.excerpt && <p className="text-lg text-dark-300 italic">{post.excerpt}</p>}
          <div className="prose prose-invert max-w-none text-dark-200" dangerouslySetInnerHTML={{ __html: post.content }} />
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-dark-700">
              {tags.map((t, i) => <span key={i} className="badge-info text-xs">#{t}</span>)}
            </div>
          )}
        </div>
        {related && related.length > 0 && (
          <div className="mt-8 pt-8 border-t border-dark-700">
            <h2 className="font-semibold text-lg mb-4">Related Posts</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link key={r.id} href={`/blog/${r.slug}`} className="card hover:border-dark-600 transition-colors">
                  <h3 className="font-medium text-sm line-clamp-2">{r.title}</h3>
                  <p className="text-xs text-dark-400 mt-2">{formatDate(r.published_at)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
        <div className="mt-6">
          <Link href="/blog" className="link flex items-center gap-1 text-sm"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
        </div>
      </article>
    </div>
  );
}

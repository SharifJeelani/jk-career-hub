// file: app/(public)/[slug]/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default async function DynamicPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();
  const { data: page } = await supabase.from('pages').select('*').eq('slug', params.slug).eq('is_active', true).single();
  if (!page) notFound();

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">{page.title}</span>
      </nav>
      <article className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">{page.title}</h1>
        <div className="prose prose-invert max-w-none text-dark-200" dangerouslySetInnerHTML={{ __html: page.content }} />
      </article>
    </div>
  );
}

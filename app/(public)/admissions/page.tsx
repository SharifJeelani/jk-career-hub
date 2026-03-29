// file: app/(public)/admissions/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import PostCard from '@/components/public/PostCard';
import FilterSidebar from '@/components/public/FilterSidebar';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = genMeta({
  title: 'University Admissions in J&K',
  description: 'Latest university admissions in Jammu & Kashmir. Kashmir University, IUST, NIT Srinagar, SKUAST and more.',
  url: '/admissions',
});

export const revalidate = 60;

export default async function AdmissionsPage({
  searchParams,
}: {
  searchParams: { org?: string; status?: string; sort?: string; page?: string; search?: string };
}) {
  const supabase = createAdminClient();
  const page = parseInt(searchParams.page || '1');
  const limit = 12;
  const offset = (page - 1) * limit;

  let query = supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug, logo_url)', { count: 'exact' })
    .eq('post_type', 'admission')
    .neq('status', 'draft');

  if (searchParams.org) query = query.eq('organization_id', searchParams.org);
  if (searchParams.status) query = query.eq('status', searchParams.status);
  if (searchParams.search) query = query.ilike('title', `%${searchParams.search}%`);

  switch (searchParams.sort) {
    case 'deadline':
      query = query.not('last_date', 'is', null).order('last_date', { ascending: true });
      break;
    case 'popular':
      query = query.order('view_count', { ascending: false });
      break;
    default:
      query = query.order('is_pinned', { ascending: false }).order('created_at', { ascending: false });
  }

  query = query.range(offset, offset + limit - 1);

  const [{ data: posts, count }, { data: organizations }] = await Promise.all([
    query,
    supabase.from('organizations').select('id, name, slug').eq('is_active', true).order('name'),
  ]);

  const totalPages = Math.ceil((count || 0) / limit);

  return (
    <div className="container-main py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-purple-400" />
          University Admissions in J&K
        </h1>
        <p className="text-dark-400 text-sm mt-1">{count || 0} admissions found</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar organizations={organizations || []} postType="admission" />
        </div>
        <div className="flex-1 min-w-0 w-full">
          <div className="grid md:grid-cols-2 gap-4">
            {posts?.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          {(!posts || posts.length === 0) && (
            <div className="text-center py-16">
              <GraduationCap className="h-12 w-12 text-dark-600 mx-auto mb-3" />
              <p className="text-dark-400">No admissions found.</p>
            </div>
          )}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <span className="btn text-sm text-dark-400">Page {page} of {totalPages}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

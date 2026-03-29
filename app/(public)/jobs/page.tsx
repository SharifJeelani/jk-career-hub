// file: app/(public)/jobs/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import PostCard from '@/components/public/PostCard';
import FilterSidebar from '@/components/public/FilterSidebar';
import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = genMeta({
  title: 'Latest Government Jobs in J&K',
  description: 'Find the latest government job notifications in Jammu & Kashmir. JKSSB, JKPSC, JK Police, JK Bank and more.',
  url: '/jobs',
});

export const revalidate = 60;

export default async function JobsPage({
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
    .eq('post_type', 'job')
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
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-primary-400" />
          Government Jobs in J&K
        </h1>
        <p className="text-dark-400 text-sm mt-1">
          {count || 0} job notifications found
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar — hidden on mobile */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar organizations={organizations || []} postType="job" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 w-full">
          {/* Search */}
          <div className="mb-4">
            <form action="/jobs" method="get">
              <input
                type="text"
                name="search"
                defaultValue={searchParams.search || ''}
                placeholder="Search jobs..."
                className="input"
              />
            </form>
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {posts?.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {(!posts || posts.length === 0) && (
            <div className="text-center py-16">
              <Briefcase className="h-12 w-12 text-dark-600 mx-auto mb-3" />
              <p className="text-dark-400">No jobs found matching your criteria.</p>
              <Link href="/jobs" className="text-sm link mt-2 inline-block">Clear all filters</Link>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {page > 1 && (
                <Link
                  href={`/jobs?page=${page - 1}${searchParams.org ? `&org=${searchParams.org}` : ''}${searchParams.status ? `&status=${searchParams.status}` : ''}`}
                  className="btn-secondary text-sm"
                >
                  Previous
                </Link>
              )}
              <span className="btn text-sm text-dark-400">
                Page {page} of {totalPages}
              </span>
              {page < totalPages && (
                <Link
                  href={`/jobs?page=${page + 1}${searchParams.org ? `&org=${searchParams.org}` : ''}${searchParams.status ? `&status=${searchParams.status}` : ''}`}
                  className="btn-secondary text-sm"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

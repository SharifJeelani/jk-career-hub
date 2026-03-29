// file: app/(public)/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import PostCard from '@/components/public/PostCard';
import OrgGrid from '@/components/public/OrgGrid';
import StatsStrip from '@/components/public/StatsStrip';
import HeroSection from '@/components/public/HeroSection';
import Link from 'next/link';
import { ChevronRight, Clock, Sparkles } from 'lucide-react';
import type { HomeSection } from '@/lib/types/common';

export const revalidate = 60;

export default async function HomePage() {
  const supabase = createAdminClient();

  // Fetch home sections config
  const { data: homeSectionsData } = await supabase
    .from('app_settings')
    .select('value')
    .eq('key', 'home_sections')
    .single();

  const sections: HomeSection[] = homeSectionsData?.value || [];
  const enabledSections = sections.filter((s) => s.enabled).sort((a, b) => a.order - b.order);

  // Default sections if none configured
  const useDefaultLayout = enabledSections.length === 0;

  // Fetch stats
  const [
    { count: activeJobs },
    { count: activeAdmissions },
    { count: resultsOut },
    { count: totalUsers },
  ] = await Promise.all([
    supabase.from('posts').select('*', { count: 'exact', head: true }).eq('post_type', 'job').in('status', ['active', 'closing_soon']),
    supabase.from('posts').select('*', { count: 'exact', head: true }).eq('post_type', 'admission').in('status', ['active', 'closing_soon']),
    supabase.from('posts').select('*', { count: 'exact', head: true }).eq('status', 'result_out'),
    supabase.from('users').select('*', { count: 'exact', head: true }),
  ]);

  // Fetch data needed by sections
  const [
    { data: latestPosts },
    { data: closingSoonPosts },
    { data: govtOrgs },
    { data: uniOrgs },
    { data: entranceExams },
    { data: recentResults },
    { data: scholarships },
    { data: banners },
    { data: testimonials },
  ] = await Promise.all([
    supabase.from('posts').select('*, organization:organizations(id, name, slug, logo_url)')
      .in('status', ['active', 'closing_soon']).order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false }).limit(6),
    supabase.from('posts').select('*, organization:organizations(id, name, slug, logo_url)')
      .in('status', ['active', 'closing_soon']).not('last_date', 'is', null)
      .gte('last_date', new Date().toISOString().split('T')[0])
      .order('last_date', { ascending: true }).limit(4),
    supabase.from('organizations').select('*').eq('type', 'govt_board').eq('is_active', true)
      .eq('is_featured', true).order('display_order').limit(12),
    supabase.from('organizations').select('*').eq('type', 'university').eq('is_active', true)
      .eq('is_featured', true).order('display_order').limit(12),
    supabase.from('posts').select('*, organization:organizations(id, name, slug, logo_url)')
      .eq('post_type', 'entrance_exam').in('status', ['active', 'upcoming']).order('exam_date').limit(4),
    supabase.from('posts').select('*, organization:organizations(id, name, slug, logo_url)')
      .eq('status', 'result_out').order('updated_at', { ascending: false }).limit(4),
    supabase.from('posts').select('*, organization:organizations(id, name, slug, logo_url)')
      .eq('post_type', 'scholarship').in('status', ['active', 'closing_soon']).order('created_at', { ascending: false }).limit(4),
    supabase.from('banners').select('*').eq('is_active', true).eq('position', 'home_top').order('display_order').limit(5),
    supabase.from('testimonials').select('*').eq('is_active', true).order('display_order').limit(6),
  ]);

  return (
    <div className="space-y-8">
      {/* Hero Section — always shown */}
      <HeroSection />

      <div className="py-2 space-y-8">
      {/* Default layout when no home_sections configured */}
      {useDefaultLayout && (
        <>
          <section className="container-main">
            <StatsStrip
              stats={{
                activeJobs: activeJobs || 0,
                activeAdmissions: activeAdmissions || 0,
                resultsOut: resultsOut || 0,
                totalUsers: totalUsers || 0,
              }}
            />
          </section>

          <section className="container-main">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary-400" />
                Latest Notifications
              </h2>
              <Link href="/jobs" className="text-sm link flex items-center gap-1">
                View All <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {latestPosts?.slice(0, 6).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
            {(!latestPosts || latestPosts.length === 0) && (
              <div className="text-center py-16">
                <Sparkles className="h-12 w-12 text-primary-400 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Welcome to JK Career Hub</h3>
                <p className="text-dark-400 text-sm max-w-md mx-auto">
                  Your one-stop platform for J&K government jobs, admissions, entrance exams, scholarships & career guidance. Posts will appear here soon!
                </p>
              </div>
            )}
          </section>

          {closingSoonPosts && closingSoonPosts.length > 0 && (
            <section className="container-main">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-400" />
                  Closing Soon
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {closingSoonPosts.slice(0, 4).map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          )}

          {govtOrgs && govtOrgs.length > 0 && (
            <section className="container-main">
              <OrgGrid title="Government Boards" organizations={govtOrgs} />
            </section>
          )}

          {uniOrgs && uniOrgs.length > 0 && (
            <section className="container-main">
              <OrgGrid title="Universities" organizations={uniOrgs} />
            </section>
          )}

          {recentResults && recentResults.length > 0 && (
            <section className="container-main">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Recent Results</h2>
                <Link href="/results" className="text-sm link flex items-center gap-1">
                  View All <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {recentResults.map((post) => (
                  <PostCard key={post.id} post={post} compact />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Configured sections layout */}
      {!useDefaultLayout && enabledSections.map((section) => {
        switch (section.type) {
          case 'banner_carousel':
            if (!banners?.length) return null;
            return (
              <section key={section.order} className="container-main">
                <div className="relative overflow-hidden rounded-2xl">
                  {banners[0] && (
                    <div className="relative">
                      {banners[0].link_url ? (
                        <a href={banners[0].link_url}>
                          <img
                            src={banners[0].image_url}
                            alt={banners[0].title || ''}
                            className="w-full h-48 sm:h-64 md:h-80 object-cover rounded-2xl"
                          />
                        </a>
                      ) : (
                        <img
                          src={banners[0].image_url}
                          alt={banners[0].title || ''}
                          className="w-full h-48 sm:h-64 md:h-80 object-cover rounded-2xl"
                        />
                      )}
                      {banners[0].title && (
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80">
                          <p className="text-white font-semibold text-lg">{banners[0].title}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>
            );

          case 'stats_strip':
            return (
              <section key={section.order} className="container-main">
                <StatsStrip
                  stats={{
                    activeJobs: activeJobs || 0,
                    activeAdmissions: activeAdmissions || 0,
                    resultsOut: resultsOut || 0,
                    totalUsers: totalUsers || 0,
                  }}
                />
              </section>
            );

          case 'org_grid':
            const orgs = section.filter?.type === 'university' ? uniOrgs : govtOrgs;
            return (
              <section key={section.order} className="container-main">
                <OrgGrid title={section.title || 'Organizations'} organizations={orgs || []} />
              </section>
            );

          case 'latest_posts':
            return (
              <section key={section.order} className="container-main">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary-400" />
                    {section.title || 'Latest Notifications'}
                  </h2>
                  <Link href="/jobs" className="text-sm link flex items-center gap-1">
                    View All <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {latestPosts?.slice(0, section.limit || 6).map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
                {(!latestPosts || latestPosts.length === 0) && (
                  <p className="text-dark-400 text-sm text-center py-8">No posts yet. Check back soon!</p>
                )}
              </section>
            );

          case 'closing_soon':
            if (!closingSoonPosts?.length) return null;
            return (
              <section key={section.order} className="container-main">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Clock className="h-5 w-5 text-orange-400" />
                    Closing Soon
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {closingSoonPosts.slice(0, section.limit || 4).map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </section>
            );

          case 'entrance_exams':
            if (!entranceExams?.length) return null;
            return (
              <section key={section.order} className="container-main">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold">Entrance Exams</h2>
                  <Link href="/entrance-exams" className="text-sm link flex items-center gap-1">
                    View All <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {entranceExams.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </section>
            );

          case 'results_strip':
            if (!recentResults?.length) return null;
            return (
              <section key={section.order} className="container-main">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold">Recent Results</h2>
                  <Link href="/results" className="text-sm link flex items-center gap-1">
                    View All <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {recentResults.map((post) => (
                    <PostCard key={post.id} post={post} compact />
                  ))}
                </div>
              </section>
            );

          case 'scholarship_spotlight':
            if (!scholarships?.length) return null;
            return (
              <section key={section.order} className="container-main">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold">Scholarships</h2>
                  <Link href="/scholarships" className="text-sm link flex items-center gap-1">
                    View All <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {scholarships.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </section>
            );

          case 'testimonials':
            if (!testimonials?.length) return null;
            return (
              <section key={section.order} className="container-main">
                <h2 className="text-lg font-bold mb-4">What Users Say</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {testimonials.map((t) => (
                    <div key={t.id} className="card">
                      <div className="flex items-center gap-3 mb-3">
                        {t.avatar_url ? (
                          <img src={t.avatar_url} alt="" className="h-10 w-10 rounded-full object-cover" />
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-400 font-bold text-sm">
                            {t.name[0]}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium">{t.name}</p>
                          {t.role && <p className="text-xs text-dark-400">{t.role}</p>}
                        </div>
                      </div>
                      <p className="text-sm text-dark-300 line-clamp-3">{t.content}</p>
                      {t.rating && (
                        <div className="flex gap-0.5 mt-2">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <span key={i} className="text-yellow-400 text-sm">&#9733;</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );

          default:
            return null;
        }
      })}
      </div>
    </div>

  );
}

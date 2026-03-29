// file: app/(public)/jobs/[slug]/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import { generateMetadata as genMeta, generateJobPostingJsonLd } from '@/lib/utils/seo';
import { formatDate, getDeadlineStatus, formatCurrency } from '@/lib/utils/formatters';
import { POST_TYPE_LABELS, POST_STATUS_LABELS } from '@/lib/types/common';
import type { PostType, PostStatus } from '@/lib/types/common';
import { getStatusColor } from '@/lib/utils/helpers';
import PostCard from '@/components/public/PostCard';
import Link from 'next/link';
import {
  Calendar, Clock, Briefcase, GraduationCap, DollarSign,
  Users, ExternalLink, FileText, Download, ChevronRight,
  CheckCircle2, Building2, Share2, Bookmark,
} from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = createAdminClient();
  const { data: post } = await supabase
    .from('posts')
    .select('title, short_description, meta_title, meta_description, featured_image, slug')
    .eq('slug', params.slug)
    .single();

  if (!post) return {};

  return genMeta({
    title: post.meta_title || post.title,
    description: post.meta_description || post.short_description || undefined,
    image: post.featured_image || undefined,
    url: `/jobs/${post.slug}`,
  });
}

export default async function JobDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();

  const { data: post } = await supabase
    .from('posts')
    .select('*, organization:organizations(*)')
    .eq('slug', params.slug)
    .neq('status', 'draft')
    .single();

  if (!post) notFound();

  // Increment view count
  await supabase.rpc('increment_view_count', { post_id: post.id });

  // Fetch related posts
  const { data: relatedPosts } = await supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug, logo_url)')
    .neq('id', post.id)
    .neq('status', 'draft')
    .eq(post.organization_id ? 'organization_id' : 'post_type', post.organization_id || post.post_type)
    .order('created_at', { ascending: false })
    .limit(4);

  // Fetch FAQs for this post
  const { data: faqs } = await supabase
    .from('faqs')
    .select('*')
    .eq('post_id', post.id)
    .eq('is_active', true)
    .order('display_order');

  // Fetch important dates
  const { data: importantDates } = await supabase
    .from('important_dates')
    .select('*')
    .eq('post_id', post.id)
    .order('date');

  const deadline = getDeadlineStatus(post.last_date);
  const org = post.organization as { name: string; slug: string; logo_url: string | null; website: string | null; full_name: string | null } | null;
  const appFee = post.application_fee as Record<string, number> | null;
  const vacancies = post.vacancy_breakdown as { category: string; posts: number }[] | null;
  const additionalLinks = post.additional_links as { label: string; url: string }[] || [];

  const jsonLd = generateJobPostingJsonLd({
    title: post.title,
    description: post.short_description || post.title,
    organization: org ? { name: org.name, logo_url: org.logo_url } : undefined,
    salary_range: post.salary_range,
    last_date: post.last_date,
    published_at: post.published_at,
    slug: post.slug,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-main py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
          <Link href="/" className="hover:text-dark-200">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/jobs" className="hover:text-dark-200">Jobs</Link>
          <ChevronRight className="h-3 w-3" />
          {org && (
            <>
              <Link href={`/organizations/${org.slug}`} className="hover:text-dark-200">{org.name}</Link>
              <ChevronRight className="h-3 w-3" />
            </>
          )}
          <span className="text-dark-300 truncate">{post.title}</span>
        </nav>

        <div className="flex gap-6">
          {/* Main Content */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Header Card */}
            <div className="card">
              <div className="flex items-start gap-4">
                {org?.logo_url && (
                  <img src={org.logo_url} alt="" className="h-14 w-14 rounded-xl object-contain bg-white p-1.5 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="badge-info text-xs">{POST_TYPE_LABELS[post.post_type as PostType]}</span>
                    <span className={`badge text-xs ${getStatusColor(post.status)}`}>
                      {POST_STATUS_LABELS[post.status as PostStatus]}
                    </span>
                    {post.is_verified && (
                      <span className="flex items-center gap-1 text-xs text-blue-400">
                        <CheckCircle2 className="h-3 w-3" /> Verified
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl md:text-2xl font-bold leading-tight">{post.title}</h1>
                  {org && (
                    <Link href={`/organizations/${org.slug}`} className="text-sm text-dark-400 hover:text-primary-400 transition-colors mt-1 inline-flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" /> {org.full_name || org.name}
                    </Link>
                  )}
                </div>
              </div>

              {/* Quick Info Strip */}
              <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-4 pt-4 border-t border-dark-700 text-sm">
                {post.total_vacancies && (
                  <span className="flex items-center gap-1.5 text-dark-300">
                    <Users className="h-4 w-4 text-primary-400" />
                    <strong>{post.total_vacancies}</strong> Vacancies
                  </span>
                )}
                {post.salary_range && (
                  <span className="flex items-center gap-1.5 text-accent-400">
                    <DollarSign className="h-4 w-4" /> {post.salary_range}
                  </span>
                )}
                {post.qualification && (
                  <span className="flex items-center gap-1.5 text-dark-300">
                    <GraduationCap className="h-4 w-4 text-secondary-400" /> {post.qualification}
                  </span>
                )}
                {post.last_date && (
                  <span className={`flex items-center gap-1.5 ${deadline.color}`}>
                    <Clock className="h-4 w-4" /> Last Date: {formatDate(post.last_date)}
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-4">
                {post.apply_link && (
                  <a href={post.apply_link} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 sm:flex-none justify-center">
                    Apply Online <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {post.notification_pdf && (
                  <a href={post.notification_pdf} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <Download className="h-4 w-4" /> Notification PDF
                  </a>
                )}
              </div>
            </div>

            {/* Important Dates */}
            {(post.start_date || post.last_date || post.exam_date || post.result_date || importantDates?.length) && (
              <div className="card">
                <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary-400" /> Important Dates
                </h2>
                <div className="space-y-3">
                  {post.notification_date && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">Notification Date</span>
                      <span className="font-medium">{formatDate(post.notification_date)}</span>
                    </div>
                  )}
                  {post.start_date && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">Application Start</span>
                      <span className="font-medium text-accent-400">{formatDate(post.start_date)}</span>
                    </div>
                  )}
                  {post.last_date && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">Last Date to Apply</span>
                      <span className={`font-medium ${deadline.color}`}>{formatDate(post.last_date)}</span>
                    </div>
                  )}
                  {post.last_date_fee && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">Last Date (Fee)</span>
                      <span className="font-medium">{formatDate(post.last_date_fee)}</span>
                    </div>
                  )}
                  {post.exam_date && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">Exam Date</span>
                      <span className="font-medium text-orange-400">{formatDate(post.exam_date)}</span>
                    </div>
                  )}
                  {post.result_date && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">Result Date</span>
                      <span className="font-medium">{formatDate(post.result_date)}</span>
                    </div>
                  )}
                  {post.interview_date && (
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-400">Interview Date</span>
                      <span className="font-medium">{formatDate(post.interview_date)}</span>
                    </div>
                  )}
                  {importantDates?.map((d) => (
                    <div key={d.id} className="flex justify-between text-sm">
                      <span className="text-dark-400">{d.title}</span>
                      <span className="font-medium">{formatDate(d.date)} {d.is_tentative && '(Tentative)'}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Application Fee */}
            {appFee && Object.values(appFee).some((v) => v > 0) && (
              <div className="card">
                <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-accent-400" /> Application Fee
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.entries(appFee).map(([cat, amount]) => (
                    amount > 0 && (
                      <div key={cat} className="bg-dark-800/50 rounded-lg p-3 text-center">
                        <p className="text-xs text-dark-400 capitalize">{cat === 'ph' ? 'PH/PwD' : cat}</p>
                        <p className="text-lg font-bold">{formatCurrency(amount)}</p>
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}

            {/* Vacancy Breakdown */}
            {vacancies && vacancies.length > 0 && (
              <div className="card">
                <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-400" /> Vacancy Breakdown
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-dark-700">
                        <th className="text-left py-2 px-3 text-dark-400 font-medium">Category</th>
                        <th className="text-right py-2 px-3 text-dark-400 font-medium">Posts</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vacancies.map((v, i) => (
                        <tr key={i} className="border-b border-dark-800">
                          <td className="py-2 px-3">{v.category}</td>
                          <td className="py-2 px-3 text-right font-medium">{v.posts}</td>
                        </tr>
                      ))}
                      <tr className="font-bold">
                        <td className="py-2 px-3">Total</td>
                        <td className="py-2 px-3 text-right">{post.total_vacancies}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Full Description */}
            {post.description && (
              <div className="card">
                <h2 className="font-semibold text-lg mb-4">Complete Details</h2>
                <div
                  className="prose prose-invert prose-sm max-w-none text-dark-300"
                  dangerouslySetInnerHTML={{ __html: post.description }}
                />
              </div>
            )}

            {/* Important Links */}
            {additionalLinks.length > 0 && (
              <div className="card">
                <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-secondary-400" /> Important Links
                </h2>
                <div className="space-y-2">
                  {additionalLinks.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg border border-dark-700 hover:border-dark-500 transition-colors"
                    >
                      <span className="text-sm">{link.label}</span>
                      <ExternalLink className="h-4 w-4 text-dark-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {faqs && faqs.length > 0 && (
              <div className="card">
                <h2 className="font-semibold text-lg mb-4">FAQs</h2>
                <div className="space-y-3">
                  {faqs.map((faq) => (
                    <details key={faq.id} className="group">
                      <summary className="cursor-pointer list-none flex items-center justify-between p-3 rounded-lg bg-dark-800/50 hover:bg-dark-800 transition-colors">
                        <span className="text-sm font-medium">{faq.question}</span>
                        <ChevronRight className="h-4 w-4 text-dark-400 transition-transform group-open:rotate-90" />
                      </summary>
                      <div className="px-3 pb-3 pt-2 text-sm text-dark-300">{faq.answer}</div>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {/* Related Posts */}
            {relatedPosts && relatedPosts.length > 0 && (
              <div>
                <h2 className="font-semibold text-lg mb-4">Related Posts</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {relatedPosts.map((rp) => (
                    <PostCard key={rp.id} post={rp} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar (Desktop) */}
          <div className="hidden lg:block w-72 flex-shrink-0 space-y-4">
            {/* Quick Links Card */}
            <div className="card sticky top-20 space-y-3">
              <h3 className="font-semibold text-sm">Quick Links</h3>
              {post.apply_link && (
                <a href={post.apply_link} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center text-sm">
                  Apply Online <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {post.notification_pdf && (
                <a href={post.notification_pdf} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-center text-sm">
                  <Download className="h-3.5 w-3.5" /> Notification PDF
                </a>
              )}
              {post.syllabus_pdf && (
                <a href={post.syllabus_pdf} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-center text-sm">
                  <Download className="h-3.5 w-3.5" /> Syllabus PDF
                </a>
              )}
              {post.admit_card_link && (
                <a href={post.admit_card_link} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-center text-sm">
                  Admit Card <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {post.result_link && (
                <a href={post.result_link} target="_blank" rel="noopener noreferrer" className="btn-accent w-full justify-center text-sm">
                  View Result <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {/* Stats */}
              <div className="border-t border-dark-700 pt-3 space-y-2 text-xs text-dark-400">
                <div className="flex justify-between">
                  <span>Views</span>
                  <span className="font-medium text-dark-300">{post.view_count}</span>
                </div>
                <div className="flex justify-between">
                  <span>Saved</span>
                  <span className="font-medium text-dark-300">{post.save_count}</span>
                </div>
                {post.published_at && (
                  <div className="flex justify-between">
                    <span>Published</span>
                    <span className="font-medium text-dark-300">{formatDate(post.published_at)}</span>
                  </div>
                )}
              </div>

              {/* Org Info */}
              {org && (
                <div className="border-t border-dark-700 pt-3">
                  <Link href={`/organizations/${org.slug}`} className="flex items-center gap-2 hover:text-primary-400 transition-colors">
                    {org.logo_url && <img src={org.logo_url} alt="" className="h-8 w-8 rounded-lg object-contain bg-white p-0.5" />}
                    <div className="text-xs">
                      <p className="font-medium">{org.name}</p>
                      <p className="text-dark-400">View all posts</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

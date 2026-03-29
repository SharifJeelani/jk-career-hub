// file: app/(public)/admissions/[slug]/page.tsx
// Reuses the same job detail layout — redirect to the unified detail component
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import { formatDate, getDeadlineStatus, formatCurrency } from '@/lib/utils/formatters';
import { POST_TYPE_LABELS, POST_STATUS_LABELS } from '@/lib/types/common';
import type { PostType, PostStatus } from '@/lib/types/common';
import { getStatusColor } from '@/lib/utils/helpers';
import PostCard from '@/components/public/PostCard';
import Link from 'next/link';
import {
  Calendar, Clock, GraduationCap, DollarSign, ExternalLink,
  Download, ChevronRight, CheckCircle2, Building2,
} from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = createAdminClient();
  const { data: post } = await supabase.from('posts').select('title, short_description, meta_title, meta_description, featured_image, slug').eq('slug', params.slug).single();
  if (!post) return {};
  return genMeta({ title: post.meta_title || post.title, description: post.meta_description || post.short_description || undefined, url: `/admissions/${post.slug}` });
}

export default async function AdmissionDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();
  const { data: post } = await supabase.from('posts').select('*, organization:organizations(*)').eq('slug', params.slug).neq('status', 'draft').single();
  if (!post) notFound();

  await supabase.rpc('increment_view_count', { post_id: post.id });

  const { data: relatedPosts } = await supabase.from('posts').select('*, organization:organizations(id, name, slug, logo_url)')
    .neq('id', post.id).eq('post_type', 'admission').neq('status', 'draft').order('created_at', { ascending: false }).limit(4);

  const deadline = getDeadlineStatus(post.last_date);
  const org = post.organization as { name: string; slug: string; logo_url: string | null; full_name: string | null } | null;
  const programs = post.programs_offered as { name: string; seats?: number; duration?: string; eligibility?: string }[] || [];

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/admissions" className="hover:text-dark-200">Admissions</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-dark-300 truncate">{post.title}</span>
      </nav>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="card">
          <div className="flex items-start gap-4">
            {org?.logo_url && <img src={org.logo_url} alt="" className="h-14 w-14 rounded-xl object-contain bg-white p-1.5" />}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="badge bg-purple-500/10 text-purple-400 text-xs">{POST_TYPE_LABELS[post.post_type as PostType]}</span>
                <span className={`badge text-xs ${getStatusColor(post.status)}`}>{POST_STATUS_LABELS[post.status as PostStatus]}</span>
              </div>
              <h1 className="text-xl md:text-2xl font-bold">{post.title}</h1>
              {org && <p className="text-sm text-dark-400 mt-1">{org.full_name || org.name}</p>}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 pt-4 border-t border-dark-700 text-sm">
            {post.last_date && (
              <span className={`flex items-center gap-1.5 ${deadline.color}`}>
                <Clock className="h-4 w-4" /> Last Date: {formatDate(post.last_date)}
              </span>
            )}
            {post.entrance_exam && (
              <span className="flex items-center gap-1.5 text-dark-300">
                <GraduationCap className="h-4 w-4 text-orange-400" /> {post.entrance_exam}
              </span>
            )}
          </div>

          <div className="flex gap-3 mt-4">
            {post.apply_link && (
              <a href={post.apply_link} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Apply Now <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {post.notification_pdf && (
              <a href={post.notification_pdf} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Download className="h-4 w-4" /> Prospectus
              </a>
            )}
          </div>
        </div>

        {/* Programs Offered */}
        {programs.length > 0 && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-4">Programs Offered</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-dark-700">
                    <th className="text-left py-2 px-3 text-dark-400">Program</th>
                    <th className="text-right py-2 px-3 text-dark-400">Seats</th>
                    <th className="text-left py-2 px-3 text-dark-400">Duration</th>
                    <th className="text-left py-2 px-3 text-dark-400">Eligibility</th>
                  </tr>
                </thead>
                <tbody>
                  {programs.map((p, i) => (
                    <tr key={i} className="border-b border-dark-800">
                      <td className="py-2 px-3 font-medium">{p.name}</td>
                      <td className="py-2 px-3 text-right">{p.seats || '—'}</td>
                      <td className="py-2 px-3 text-dark-300">{p.duration || '—'}</td>
                      <td className="py-2 px-3 text-dark-300">{p.eligibility || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Dates */}
        {(post.start_date || post.last_date || post.exam_date) && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-4">Important Dates</h2>
            <div className="space-y-3">
              {post.start_date && <div className="flex justify-between text-sm"><span className="text-dark-400">Application Start</span><span className="font-medium">{formatDate(post.start_date)}</span></div>}
              {post.last_date && <div className="flex justify-between text-sm"><span className="text-dark-400">Last Date</span><span className={`font-medium ${deadline.color}`}>{formatDate(post.last_date)}</span></div>}
              {post.exam_date && <div className="flex justify-between text-sm"><span className="text-dark-400">Entrance Exam</span><span className="font-medium">{formatDate(post.exam_date)}</span></div>}
              {post.result_date && <div className="flex justify-between text-sm"><span className="text-dark-400">Result</span><span className="font-medium">{formatDate(post.result_date)}</span></div>}
            </div>
          </div>
        )}

        {post.description && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-4">Complete Details</h2>
            <div className="prose prose-invert prose-sm max-w-none text-dark-300" dangerouslySetInnerHTML={{ __html: post.description }} />
          </div>
        )}

        {relatedPosts && relatedPosts.length > 0 && (
          <div>
            <h2 className="font-semibold text-lg mb-4">More Admissions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {relatedPosts.map((rp) => <PostCard key={rp.id} post={rp} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

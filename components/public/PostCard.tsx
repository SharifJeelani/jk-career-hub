'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Briefcase, GraduationCap, Clock, CheckCircle2, AlertTriangle, Flame } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import { POST_TYPE_LABELS } from '@/lib/types/common';
import type { PostType } from '@/lib/types/common';
import { cn, getStatusColor } from '@/lib/utils/helpers';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    slug: string;
    short_description?: string | null;
    post_type: string;
    status: string;
    priority?: string;
    total_vacancies?: number | null;
    last_date?: string | null;
    start_date?: string | null;
    salary_range?: string | null;
    featured_image?: string | null;
    is_featured?: boolean;
    is_verified?: boolean;
    organization?: { name: string; slug: string; logo_url?: string | null } | null;
  };
  compact?: boolean;
}

const typeConfig: Record<string, { color: string; bg: string; bar: string }> = {
  job:           { color: 'text-blue-400',    bg: 'bg-blue-500/10',    bar: 'from-blue-500/60 via-blue-400/40' },
  admission:     { color: 'text-purple-400',  bg: 'bg-purple-500/10',  bar: 'from-purple-500/60 via-purple-400/40' },
  entrance_exam: { color: 'text-orange-400',  bg: 'bg-orange-500/10',  bar: 'from-orange-500/60 via-orange-400/40' },
  scholarship:   { color: 'text-emerald-400', bg: 'bg-emerald-500/10', bar: 'from-emerald-500/60 via-emerald-400/40' },
  result:        { color: 'text-amber-400',   bg: 'bg-amber-500/10',   bar: 'from-amber-500/60 via-amber-400/40' },
  admit_card:    { color: 'text-cyan-400',    bg: 'bg-cyan-500/10',    bar: 'from-cyan-500/60 via-cyan-400/40' },
  answer_key:    { color: 'text-pink-400',    bg: 'bg-pink-500/10',    bar: 'from-pink-500/60 via-pink-400/40' },
  datesheet:     { color: 'text-indigo-400',  bg: 'bg-indigo-500/10',  bar: 'from-indigo-500/60 via-indigo-400/40' },
  counselling:   { color: 'text-teal-400',    bg: 'bg-teal-500/10',    bar: 'from-teal-500/60 via-teal-400/40' },
};

const postTypeToPath: Record<string, string> = {
  job: 'jobs', admission: 'admissions', entrance_exam: 'entrance-exams',
  scholarship: 'scholarships', result: 'results', form: 'jobs',
  datesheet: 'entrance-exams', answer_key: 'results', admit_card: 'entrance-exams',
  counselling: 'admissions', walkin: 'jobs', other: 'jobs',
};

function OrgLogo({ org }: { org: { name: string; logo_url?: string | null } | null | undefined; fallbackClass: string }) {
  const [err, setErr] = useState(false);
  if (!org) return <Briefcase className="h-5 w-5 text-dark-500" />;
  const initials = org.name.slice(0, 2).toUpperCase();
  if (org.logo_url && !err) {
    return <img src={org.logo_url} alt={org.name} className="h-8 w-8 object-contain" onError={() => setErr(true)} />;
  }
  return <span className="text-xs font-extrabold text-gradient">{initials}</span>;
}

function DaysLeft({ date }: { date: string }) {
  const diff = Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
  if (diff < 0) return null;
  if (diff === 0) return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-300 bg-red-500/15 px-2 py-0.5 rounded-full ring-1 ring-red-500/20 animate-pulse">
      <Flame className="h-2.5 w-2.5" /> Last Day
    </span>
  );
  if (diff <= 3) return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-orange-300 bg-orange-500/15 px-2 py-0.5 rounded-full ring-1 ring-orange-500/20">
      <AlertTriangle className="h-2.5 w-2.5" /> {diff}d left
    </span>
  );
  if (diff <= 7) return (
    <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-full ring-1 ring-amber-500/20">
      <Clock className="h-2.5 w-2.5" /> {diff}d left
    </span>
  );
  return null;
}

export default function PostCard({ post, compact }: PostCardProps) {
  const config = typeConfig[post.post_type] || typeConfig.job;
  const path = postTypeToPath[post.post_type] || 'jobs';
  const isUrgent = post.priority === 'urgent';
  const isResultOut = post.status === 'result_out';

  if (compact) {
    return (
      <Link href={`/${path}/${post.slug}`} className="group block perspective">
        <div className="flex items-start gap-3 p-4 rounded-2xl border border-dark-700/40 bg-dark-900/60 hover:border-primary-500/20 transition-all duration-300 card-3d glass-3d">
          <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center shrink-0 icon-3d', config.bg)}>
            <OrgLogo org={post.organization} fallbackClass={config.color} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold line-clamp-1 group-hover:text-primary-300 transition-colors">{post.title}</p>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              {post.organization && <span className="text-[10px] text-dark-500">{post.organization.name}</span>}
              {post.last_date && <DaysLeft date={post.last_date} />}
            </div>
          </div>
          {isResultOut && <span className="badge-success shrink-0 text-[10px]">Result Out</span>}
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/${path}/${post.slug}`} className="group block h-full perspective">
      <article className={cn(
        'h-full relative rounded-2xl overflow-hidden transition-all duration-400 shine',
        'border border-dark-700/40',
        isUrgent && 'border-red-500/25',
        isResultOut && 'border-emerald-500/20',
      )}
      style={{
        background: 'linear-gradient(145deg, rgba(15,23,42,0.95) 0%, rgba(8,12,22,0.98) 100%)',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.03), 0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)',
        transformStyle: 'preserve-3d',
        transition: 'all 0.4s cubic-bezier(0.23,1,0.32,1)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px) rotateX(3deg) rotateY(-1deg)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 1px rgba(99,102,241,0.15), 0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.08), inset 0 1px 0 rgba(255,255,255,0.07)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.transform = '';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 1px rgba(255,255,255,0.03), 0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)';
      }}
      >
        {/* 3D top accent bar */}
        <div className={cn('h-[2px] bg-gradient-to-r to-transparent', config.bar,
          isUrgent && 'from-red-500/70 via-red-400/50',
          isResultOut && 'from-emerald-500/70 via-emerald-400/50',
        )} />

        {/* Featured badge */}
        {post.is_featured && (
          <div className="absolute top-3 right-3 z-10">
            <span className="badge-gold text-[9px] px-2 py-0.5 neon-border-gold">⭐ Featured</span>
          </div>
        )}

        <div className="p-5">
          {/* Org + type row */}
          <div className="flex items-start gap-3 mb-3">
            <div className={cn(
              'h-12 w-12 rounded-xl flex items-center justify-center shrink-0 icon-3d ring-1 ring-white/5',
              config.bg,
            )}>
              {post.post_type === 'admission' || post.post_type === 'entrance_exam'
                ? post.organization?.logo_url
                  ? <OrgLogo org={post.organization} fallbackClass={config.color} />
                  : <GraduationCap className={cn('h-6 w-6', config.color)} />
                : <OrgLogo org={post.organization} fallbackClass={config.color} />
              }
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ring-1', config.bg, config.color,
                  `ring-[${config.color.replace('text-','')}]/20`
                )}>
                  {POST_TYPE_LABELS[post.post_type as PostType] || post.post_type}
                </span>
                {isUrgent && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-300 bg-red-500/10 px-1.5 py-0.5 rounded-full animate-pulse">🔥 Urgent</span>
                )}
                {post.is_verified && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
              </div>
              {post.organization && (
                <p className="text-[11px] text-dark-500 truncate">{post.organization.name}</p>
              )}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-sm font-bold leading-snug line-clamp-2 mb-3 group-hover:text-primary-300 transition-colors duration-200 text-3d">
            {post.title}
          </h3>

          {/* Description */}
          {post.short_description && (
            <p className="text-xs text-dark-400 line-clamp-2 mb-3 leading-relaxed">{post.short_description}</p>
          )}

          {/* Meta */}
          {(post.total_vacancies || post.salary_range) && (
            <div className="flex flex-wrap gap-2 mb-3">
              {post.total_vacancies && (
                <span className="inline-flex items-center gap-1 text-[11px] bg-dark-800/60 text-dark-300 px-2.5 py-1 rounded-lg">
                  <span className="text-primary-400 font-bold">{post.total_vacancies}</span> vacancies
                </span>
              )}
              {post.salary_range && (
                <span className="inline-flex items-center text-[11px] bg-dark-800/60 text-emerald-400 px-2.5 py-1 rounded-lg font-medium">
                  {post.salary_range}
                </span>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-dark-800/60">
            <div className="flex items-center gap-2 min-w-0">
              {post.last_date ? (
                <>
                  <span className="text-[10px] text-dark-600">Due</span>
                  <span className="text-[11px] font-medium text-dark-400 truncate">{formatDate(post.last_date)}</span>
                  <DaysLeft date={post.last_date} />
                </>
              ) : isResultOut ? (
                <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Result Declared
                </span>
              ) : (
                <span className="text-[10px] text-dark-700">No deadline</span>
              )}
            </div>
            <span className={cn('badge text-[9px] shrink-0', getStatusColor(post.status))}>
              {post.status.replace(/_/g, ' ')}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

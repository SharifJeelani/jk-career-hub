// file: app/(public)/organizations/[slug]/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import PostCard from '@/components/public/PostCard';
import Link from 'next/link';
import { Building2, Globe, Phone, Mail, ChevronRight, ExternalLink } from 'lucide-react';
import { ORG_TYPE_LABELS } from '@/lib/types/common';
import type { OrgType } from '@/lib/types/common';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = createAdminClient();
  const { data: org } = await supabase.from('organizations').select('name, full_name, description, logo_url, slug').eq('slug', params.slug).single();
  if (!org) return {};
  return genMeta({ title: `${org.name} — Latest Notifications`, description: org.description || `Latest jobs, admissions and results from ${org.full_name || org.name}`, url: `/organizations/${org.slug}` });
}

export default async function OrganizationDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();
  const { data: org } = await supabase.from('organizations').select('*').eq('slug', params.slug).eq('is_active', true).single();
  if (!org) notFound();

  const { data: posts } = await supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug, logo_url)')
    .eq('organization_id', org.id)
    .neq('status', 'draft')
    .order('created_at', { ascending: false })
    .limit(20);

  const { data: faqs } = await supabase.from('faqs').select('*').eq('organization_id', org.id).eq('is_active', true).order('display_order');

  const helplines = org.helpline_numbers as { label: string; number: string }[] || [];
  const emails = org.email_contacts as { label: string; email: string }[] || [];

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/organizations" className="hover:text-dark-200">Organizations</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">{org.name}</span>
      </nav>

      {/* Org Header */}
      <div className="card mb-6">
        <div className="flex items-start gap-4">
          {org.logo_url ? (
            <img src={org.logo_url} alt="" className="h-16 w-16 rounded-xl object-contain bg-white p-1.5" />
          ) : (
            <div className="h-16 w-16 rounded-xl bg-primary-500/10 flex items-center justify-center">
              <Building2 className="h-8 w-8 text-primary-400" />
            </div>
          )}
          <div className="flex-1">
            <span className="badge-info text-xs">{ORG_TYPE_LABELS[org.type as OrgType]}</span>
            <h1 className="text-2xl font-bold mt-1">{org.full_name || org.name}</h1>
            {org.description && <p className="text-sm text-dark-300 mt-2">{org.description}</p>}
            <div className="flex flex-wrap gap-3 mt-3">
              {org.website && (
                <a href={org.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm link">
                  <Globe className="h-3.5 w-3.5" /> Official Website
                </a>
              )}
              {helplines.map((h, i) => (
                <a key={i} href={`tel:${h.number}`} className="flex items-center gap-1 text-sm text-dark-400 hover:text-dark-200">
                  <Phone className="h-3.5 w-3.5" /> {h.label}: {h.number}
                </a>
              ))}
              {emails.map((e, i) => (
                <a key={i} href={`mailto:${e.email}`} className="flex items-center gap-1 text-sm text-dark-400 hover:text-dark-200">
                  <Mail className="h-3.5 w-3.5" /> {e.email}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      <h2 className="text-lg font-bold mb-4">Latest from {org.name}</h2>
      {posts && posts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      ) : (
        <p className="text-dark-400 text-sm py-8 text-center">No posts from this organization yet.</p>
      )}

      {/* FAQs */}
      {faqs && faqs.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-bold mb-4">FAQs about {org.name}</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.id} className="card group">
                <summary className="cursor-pointer list-none flex items-center justify-between">
                  <span className="text-sm font-medium">{faq.question}</span>
                  <ChevronRight className="h-4 w-4 text-dark-400 group-open:rotate-90 transition-transform" />
                </summary>
                <p className="text-sm text-dark-300 mt-3 pt-3 border-t border-dark-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

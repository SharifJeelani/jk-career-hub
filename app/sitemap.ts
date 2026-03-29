// file: app/sitemap.ts
import { MetadataRoute } from 'next';
import { createAdminClient } from '@/lib/supabase/admin';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://jkcareerhub.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createAdminClient();

  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1.0 },
    { url: `${BASE_URL}/jobs`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${BASE_URL}/admissions`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${BASE_URL}/entrance-exams`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${BASE_URL}/scholarships`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${BASE_URL}/results`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${BASE_URL}/syllabus`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${BASE_URL}/previous-papers`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${BASE_URL}/organizations`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.6 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.4 },
  ];

  // Dynamic post pages
  const { data: posts } = await supabase.from('posts').select('slug, post_type, updated_at').eq('status', 'published');
  const postPages = (posts || []).map(p => {
    const typeMap: Record<string, string> = { job: 'jobs', admission: 'admissions', entrance_exam: 'entrance-exams', scholarship: 'scholarships' };
    return {
      url: `${BASE_URL}/${typeMap[p.post_type] || 'jobs'}/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    };
  });

  // Organizations
  const { data: orgs } = await supabase.from('organizations').select('slug, updated_at').eq('is_active', true);
  const orgPages = (orgs || []).map(o => ({
    url: `${BASE_URL}/organizations/${o.slug}`,
    lastModified: new Date(o.updated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Blog posts
  const { data: blogs } = await supabase.from('blog_posts').select('slug, updated_at').eq('is_published', true);
  const blogPages = (blogs || []).map(b => ({
    url: `${BASE_URL}/blog/${b.slug}`,
    lastModified: new Date(b.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Dynamic pages
  const { data: pages } = await supabase.from('pages').select('slug, updated_at').eq('is_active', true);
  const dynamicPages = (pages || []).map(p => ({
    url: `${BASE_URL}/${p.slug}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.4,
  }));

  return [...staticPages, ...postPages, ...orgPages, ...blogPages, ...dynamicPages];
}

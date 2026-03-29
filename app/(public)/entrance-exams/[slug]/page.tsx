// file: app/(public)/entrance-exams/[slug]/page.tsx
// Reuses same detail pattern as jobs
import { redirect } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/admin';

export default async function EntranceExamDetailPage({ params }: { params: { slug: string } }) {
  // All post detail pages use the same component — redirect to jobs detail which handles all types
  const supabase = createAdminClient();
  const { data } = await supabase.from('posts').select('slug').eq('slug', params.slug).single();
  if (!data) redirect('/entrance-exams');
  // We render it inline using the same pattern
  const { default: JobDetailPage } = await import('../../jobs/[slug]/page');
  return JobDetailPage({ params });
}

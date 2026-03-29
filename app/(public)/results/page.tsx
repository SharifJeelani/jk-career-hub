// file: app/(public)/results/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import Link from 'next/link';
import { Trophy, ExternalLink, Download } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = genMeta({ title: 'Latest Results', url: '/results' });
export const revalidate = 60;

export default async function ResultsPage() {
  const supabase = createAdminClient();
  const { data: results } = await supabase.from('results').select('*, organization:organizations(id, name, slug)').eq('is_active', true).order('result_date', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false }).limit(50);

  return (
    <div className="container-main py-6">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-6"><Trophy className="h-6 w-6 text-yellow-400" /> Latest Results</h1>
      <div className="space-y-3">
        {results?.map((r) => (
          <div key={r.id} className="card flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="badge-info text-xs">{(r.result_type || '').replace(/_/g, ' ')}</span>
                {r.result_date && <span className="text-xs text-dark-400">{formatDate(r.result_date)}</span>}
              </div>
              <h3 className="font-medium text-sm">{r.title}</h3>
              <p className="text-xs text-dark-400 mt-0.5">{(r.organization as {name:string}|null)?.name || ''} {r.total_selected ? `· ${r.total_selected} selected` : ''}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0 ml-4">
              {r.result_pdf_url && <a href={r.result_pdf_url} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs"><Download className="h-3 w-3" /> PDF</a>}
              {r.result_link && <a href={r.result_link} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs"><ExternalLink className="h-3 w-3" /> View</a>}
            </div>
          </div>
        ))}
        {(!results || results.length === 0) && <p className="text-dark-400 text-center py-16">No results published yet.</p>}
      </div>
    </div>
  );
}

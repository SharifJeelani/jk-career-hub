// file: app/(public)/results/[slug]/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Trophy, ChevronRight, Download, ExternalLink } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

export default async function ResultDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();
  const { data: result } = await supabase.from('results').select('*, organization:organizations(id, name, slug)').eq('slug', params.slug).eq('is_active', true).single();
  if (!result) notFound();

  const cutOffs = result.cut_off_marks as { category: string; marks: number }[] || [];
  const categoryWise = result.category_wise as { category: string; selected: number; cutoff?: number }[] || [];

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <Link href="/results" className="hover:text-dark-200">Results</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300 truncate">{result.title}</span>
      </nav>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="card">
          <span className="badge-info text-xs">{(result.result_type || '').replace(/_/g,' ')}</span>
          <h1 className="text-2xl font-bold mt-2">{result.title}</h1>
          <p className="text-dark-400 mt-1">{(result.organization as {name:string}|null)?.name}</p>
          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            {result.result_date && <span>Date: <strong>{formatDate(result.result_date)}</strong></span>}
            {result.total_selected && <span>Total Selected: <strong>{result.total_selected}</strong></span>}
          </div>
          <div className="flex gap-3 mt-4">
            {result.result_pdf_url && <a href={result.result_pdf_url} target="_blank" rel="noopener noreferrer" className="btn-primary"><Download className="h-4 w-4" /> Download PDF</a>}
            {result.result_link && <a href={result.result_link} target="_blank" rel="noopener noreferrer" className="btn-secondary"><ExternalLink className="h-4 w-4" /> Check Result</a>}
          </div>
        </div>
        {cutOffs.length > 0 && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-4">Cut Off Marks</h2>
            <table className="w-full text-sm"><thead><tr className="border-b border-dark-700"><th className="text-left py-2 px-3 text-dark-400">Category</th><th className="text-right py-2 px-3 text-dark-400">Marks</th></tr></thead>
            <tbody>{cutOffs.map((c, i) => <tr key={i} className="border-b border-dark-800"><td className="py-2 px-3">{c.category}</td><td className="py-2 px-3 text-right font-medium">{c.marks}</td></tr>)}</tbody></table>
          </div>
        )}
        {categoryWise.length > 0 && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-4">Category-wise Selection</h2>
            <table className="w-full text-sm"><thead><tr className="border-b border-dark-700"><th className="text-left py-2 px-3 text-dark-400">Category</th><th className="text-right py-2 px-3 text-dark-400">Selected</th><th className="text-right py-2 px-3 text-dark-400">Cutoff</th></tr></thead>
            <tbody>{categoryWise.map((c, i) => <tr key={i} className="border-b border-dark-800"><td className="py-2 px-3">{c.category}</td><td className="py-2 px-3 text-right font-medium">{c.selected}</td><td className="py-2 px-3 text-right">{c.cutoff || '—'}</td></tr>)}</tbody></table>
          </div>
        )}
        {result.remarks && <div className="card"><h2 className="font-semibold mb-2">Remarks</h2><p className="text-sm text-dark-300">{result.remarks}</p></div>}
        {result.next_stage && <div className="card"><h2 className="font-semibold mb-2">Next Stage</h2><p className="text-sm text-dark-300">{result.next_stage} {result.next_stage_date && `— ${formatDate(result.next_stage_date)}`}</p></div>}
      </div>
    </div>
  );
}

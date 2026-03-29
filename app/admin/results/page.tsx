// file: app/admin/results/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Trophy, Plus } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

export default async function AdminResultsPage() {
  const supabase = createServerSupabaseClient();
  const { data: results } = await supabase.from('results').select('*, organization:organizations(id, name)').order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Trophy className="h-6 w-6" /> Results</h1>
        <Link href="/admin/results/new" className="btn-primary"><Plus className="h-4 w-4" /> Add Result</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-dark-700">
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Title</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Type</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Date</th>
            <th className="text-center py-3 px-4 text-dark-400 font-medium">Selected</th>
            <th className="text-right py-3 px-4 text-dark-400 font-medium">Actions</th>
          </tr></thead>
          <tbody>
            {results?.map((r) => (
              <tr key={r.id} className="border-b border-dark-800 hover:bg-dark-800/50">
                <td className="py-3 px-4"><p className="font-medium truncate max-w-xs">{r.title}</p><p className="text-xs text-dark-400">{(r.organization as {name:string}|null)?.name || '—'}</p></td>
                <td className="py-3 px-4"><span className="badge-info text-xs">{r.result_type}</span></td>
                <td className="py-3 px-4 text-dark-300 text-xs">{r.result_date ? formatDate(r.result_date) : '—'}</td>
                <td className="py-3 px-4 text-center">{r.total_selected || '—'}</td>
                <td className="py-3 px-4 text-right"><Link href={`/admin/results/${r.id}/edit`} className="btn-ghost text-xs">Edit</Link></td>
              </tr>
            ))}
            {(!results || results.length === 0) && <tr><td colSpan={5} className="py-8 text-center text-dark-400">No results yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// file: app/admin/syllabus/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { BookOpen, Plus } from 'lucide-react';

export default async function AdminSyllabusPage() {
  const supabase = createServerSupabaseClient();
  const { data: items } = await supabase.from('syllabus').select('*, organization:organizations(id, name)').order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><BookOpen className="h-6 w-6" /> Syllabus</h1>
        <Link href="/admin/syllabus/new" className="btn-primary"><Plus className="h-4 w-4" /> Add Syllabus</Link>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-dark-700">
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Title</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Organization</th>
            <th className="text-center py-3 px-4 text-dark-400 font-medium">Marks</th>
            <th className="text-center py-3 px-4 text-dark-400 font-medium">Duration</th>
            <th className="text-right py-3 px-4 text-dark-400 font-medium">Actions</th>
          </tr></thead>
          <tbody>
            {items?.map((s) => (
              <tr key={s.id} className="border-b border-dark-800 hover:bg-dark-800/50">
                <td className="py-3 px-4 font-medium">{s.title}</td>
                <td className="py-3 px-4 text-dark-400">{(s.organization as {name:string}|null)?.name || '—'}</td>
                <td className="py-3 px-4 text-center">{s.total_marks || '—'}</td>
                <td className="py-3 px-4 text-center">{s.duration_minutes ? `${s.duration_minutes} min` : '—'}</td>
                <td className="py-3 px-4 text-right"><Link href={`/admin/syllabus/${s.id}/edit`} className="btn-ghost text-xs">Edit</Link></td>
              </tr>
            ))}
            {(!items || items.length === 0) && <tr><td colSpan={5} className="py-8 text-center text-dark-400">No syllabus entries yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// file: app/(public)/syllabus/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import Link from 'next/link';
import { BookOpen, Clock, FileText, Download } from 'lucide-react';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = genMeta({ title: 'Exam Syllabus', url: '/syllabus' });
export const revalidate = 300;

export default async function SyllabusPage() {
  const supabase = createAdminClient();
  const { data: items } = await supabase.from('syllabus').select('*, organization:organizations(id, name, slug)').eq('is_active', true).order('created_at', { ascending: false });

  return (
    <div className="container-main py-6">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-6"><BookOpen className="h-6 w-6 text-primary-400" /> Exam Syllabus</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items?.map((s) => (
          <Link key={s.id} href={`/syllabus/${s.slug}`} className="card hover:border-primary-500/30 group">
            <h3 className="font-medium group-hover:text-primary-400 transition-colors">{s.title}</h3>
            {(s.organization as {name:string}|null)?.name && <p className="text-xs text-dark-400 mt-1">{(s.organization as {name:string}).name}</p>}
            <div className="flex gap-3 mt-3 text-xs text-dark-400">
              {s.total_marks && <span className="flex items-center gap-1"><FileText className="h-3 w-3" /> {s.total_marks} marks</span>}
              {s.duration_minutes && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {s.duration_minutes} min</span>}
              {s.total_questions && <span>{s.total_questions} questions</span>}
            </div>
            {s.pdf_url && <div className="mt-2"><span className="badge-info text-xs flex items-center gap-1 w-fit"><Download className="h-3 w-3" /> PDF Available</span></div>}
          </Link>
        ))}
      </div>
      {(!items || items.length === 0) && <p className="text-dark-400 text-center py-16">No syllabus entries yet.</p>}
    </div>
  );
}

// file: app/(public)/previous-papers/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import Link from 'next/link';
import { FileText, Download, ChevronRight } from 'lucide-react';

export const metadata = { title: 'Previous Papers - JK Career Hub', description: 'Download previous year question papers for J&K government exams.' };

export default async function PreviousPapersPage() {
  const supabase = createAdminClient();
  const { data: papers } = await supabase.from('previous_papers').select('*, organization:organizations(id, name, slug)').eq('is_active', true).order('year', { ascending: false });

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">Previous Papers</span>
      </nav>
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2"><FileText className="h-6 w-6 text-primary-400" /> Previous Year Papers</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {papers?.map((p) => (
          <Link key={p.id} href={`/previous-papers/${p.slug}`} className="card hover:border-dark-600 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-semibold">{p.title}</h2>
                <p className="text-sm text-dark-400 mt-1">{(p.organization as {name:string}|null)?.name}</p>
              </div>
              <span className="badge-info text-xs">{p.year}</span>
            </div>
            {p.exam_name && <p className="text-xs text-dark-400 mt-2">{p.exam_name}</p>}
            <div className="flex gap-2 mt-3">
              {p.paper_pdf_url && <span className="text-xs text-primary-400 flex items-center gap-1"><Download className="h-3 w-3" /> Paper</span>}
              {p.answer_key_url && <span className="text-xs text-green-400 flex items-center gap-1"><Download className="h-3 w-3" /> Key</span>}
              {p.solution_pdf_url && <span className="text-xs text-accent-400 flex items-center gap-1"><Download className="h-3 w-3" /> Solution</span>}
            </div>
          </Link>
        ))}
        {(!papers || papers.length === 0) && <div className="col-span-full text-center text-dark-400 py-12">No previous papers available yet.</div>}
      </div>
    </div>
  );
}

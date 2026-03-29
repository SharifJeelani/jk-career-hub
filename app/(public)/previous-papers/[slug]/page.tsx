// file: app/(public)/previous-papers/[slug]/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Download, ExternalLink, FileText } from 'lucide-react';

export default async function PreviousPaperDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();
  const { data: paper } = await supabase.from('previous_papers').select('*, organization:organizations(id, name, slug)').eq('slug', params.slug).eq('is_active', true).single();
  if (!paper) notFound();

  const subjects = (paper.subjects as string[]) || [];

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <Link href="/previous-papers" className="hover:text-dark-200">Previous Papers</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300 truncate">{paper.title}</span>
      </nav>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <span className="badge-info text-xs">{paper.year}</span>
              <h1 className="text-2xl font-bold mt-2">{paper.title}</h1>
              <p className="text-dark-400 mt-1">{(paper.organization as {name:string}|null)?.name}</p>
              {paper.exam_name && <p className="text-sm text-dark-400 mt-1">{paper.exam_name}</p>}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-4">
            {paper.paper_pdf_url && <a href={paper.paper_pdf_url} target="_blank" rel="noopener noreferrer" className="btn-primary"><Download className="h-4 w-4" /> Download Paper</a>}
            {paper.answer_key_url && <a href={paper.answer_key_url} target="_blank" rel="noopener noreferrer" className="btn-secondary"><FileText className="h-4 w-4" /> Answer Key</a>}
            {paper.solution_pdf_url && <a href={paper.solution_pdf_url} target="_blank" rel="noopener noreferrer" className="btn-secondary"><ExternalLink className="h-4 w-4" /> Solution</a>}
          </div>
        </div>
        {subjects.length > 0 && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-3">Subjects</h2>
            <div className="flex flex-wrap gap-2">
              {subjects.map((s, i) => <span key={i} className="badge-info text-xs">{s}</span>)}
            </div>
          </div>
        )}
        {paper.description && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-3">Description</h2>
            <div className="text-sm text-dark-300 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: paper.description }} />
          </div>
        )}
      </div>
    </div>
  );
}

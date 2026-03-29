// file: app/(public)/syllabus/[slug]/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, ChevronRight, Download, Clock, FileText, AlertTriangle, Lightbulb } from 'lucide-react';

export default async function SyllabusDetailPage({ params }: { params: { slug: string } }) {
  const supabase = createAdminClient();
  const { data: syllabus } = await supabase.from('syllabus').select('*, organization:organizations(id, name, slug)').eq('slug', params.slug).eq('is_active', true).single();
  if (!syllabus) notFound();

  const subjects = syllabus.subjects as { name: string; topics: string[]; marks?: number; questions?: number; weightage?: string }[] || [];
  const negMarking = syllabus.negative_marking as { applicable: boolean; ratio?: string } | null;

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <Link href="/syllabus" className="hover:text-dark-200">Syllabus</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300 truncate">{syllabus.title}</span>
      </nav>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="card">
          <h1 className="text-2xl font-bold flex items-center gap-2"><BookOpen className="h-6 w-6 text-primary-400" /> {syllabus.title}</h1>
          {(syllabus.organization as {name:string}|null)?.name && <p className="text-dark-400 mt-1">{(syllabus.organization as {name:string;slug:string}).name}</p>}
          <div className="flex flex-wrap gap-4 mt-4 text-sm text-dark-300">
            {syllabus.total_marks && <span className="flex items-center gap-1"><FileText className="h-4 w-4 text-primary-400" /> {syllabus.total_marks} Total Marks</span>}
            {syllabus.total_questions && <span>{syllabus.total_questions} Questions</span>}
            {syllabus.duration_minutes && <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-secondary-400" /> {syllabus.duration_minutes} Minutes</span>}
            {negMarking?.applicable && <span className="flex items-center gap-1 text-red-400"><AlertTriangle className="h-4 w-4" /> Negative Marking {negMarking.ratio && `(${negMarking.ratio})`}</span>}
          </div>
          {syllabus.pdf_url && <a href={syllabus.pdf_url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 inline-flex"><Download className="h-4 w-4" /> Download Syllabus PDF</a>}
        </div>

        {subjects.length > 0 && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-4">Subjects & Topics</h2>
            <div className="space-y-4">
              {subjects.map((subject, i) => (
                <details key={i} className="group" open={i === 0}>
                  <summary className="cursor-pointer list-none flex items-center justify-between p-3 rounded-lg bg-dark-800/50 hover:bg-dark-800">
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-lg bg-primary-500/10 flex items-center justify-center text-xs font-bold text-primary-400">{i + 1}</span>
                      <div>
                        <span className="font-medium text-sm">{subject.name}</span>
                        <div className="flex gap-3 text-xs text-dark-400 mt-0.5">
                          {subject.marks && <span>{subject.marks} marks</span>}
                          {subject.questions && <span>{subject.questions} questions</span>}
                          {subject.weightage && <span>{subject.weightage}</span>}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-dark-400 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="p-3">
                    <ul className="space-y-1">
                      {subject.topics.map((topic, j) => (
                        <li key={j} className="text-sm text-dark-300 flex items-start gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {syllabus.preparation_tips && (
          <div className="card">
            <h2 className="font-semibold text-lg mb-3 flex items-center gap-2"><Lightbulb className="h-5 w-5 text-yellow-400" /> Preparation Tips</h2>
            <div className="text-sm text-dark-300 whitespace-pre-wrap">{syllabus.preparation_tips}</div>
          </div>
        )}

        {syllabus.important_notes && (
          <div className="card border-yellow-500/20">
            <h2 className="font-semibold text-lg mb-3 flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-yellow-400" /> Important Notes</h2>
            <div className="text-sm text-dark-300 whitespace-pre-wrap">{syllabus.important_notes}</div>
          </div>
        )}
      </div>
    </div>
  );
}

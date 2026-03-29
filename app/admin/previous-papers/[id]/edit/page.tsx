// file: app/admin/previous-papers/[id]/edit/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function EditPreviousPaperPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [orgs, setOrgs] = useState<{id:string;name:string}[]>([]);
  const [form, setForm] = useState({
    title: '', slug: '', organization_id: '', year: new Date().getFullYear(),
    exam_name: '', paper_pdf_url: '', answer_key_url: '', solution_pdf_url: '',
    subjects: [] as string[], description: '', is_active: true,
  });

  useEffect(() => {
    fetch('/api/organizations').then(r => r.json()).then(d => d.data && setOrgs(d.data));
    if (!isNew) {
      fetch(`/api/previous-papers?id=${params.id}`).then(r => r.json()).then(d => {
        if (d.data) {
          const item = Array.isArray(d.data) ? d.data.find((x: any) => x.id === params.id) : d.data;
          if (item) setForm({
            title: item.title || '', slug: item.slug || '', organization_id: item.organization_id || '',
            year: item.year || new Date().getFullYear(), exam_name: item.exam_name || '',
            paper_pdf_url: item.paper_pdf_url || '', answer_key_url: item.answer_key_url || '',
            solution_pdf_url: item.solution_pdf_url || '', subjects: item.subjects || [],
            description: item.description || '', is_active: item.is_active ?? true,
          });
        }
        setLoading(false);
      });
    }
  }, [isNew, params.id]);

  const save = async () => {
    setSaving(true);
    const method = isNew ? 'POST' : 'PUT';
    const body = isNew ? form : { id: params.id, ...form };
    const res = await fetch('/api/previous-papers', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    setSaving(false);
    if (data.success) router.push('/admin/previous-papers');
    else alert(data.error);
  };

  if (loading) return <div className="p-8 text-center text-dark-400">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{isNew ? 'Add Previous Paper' : 'Edit Previous Paper'}</h1>
      <div className="card space-y-4">
        <div><label className="label">Title *</label><input className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
        <div><label className="label">Slug</label><input className="input" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} placeholder="Auto-generated if empty" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Organization</label>
            <select className="input" value={form.organization_id} onChange={e => setForm({...form, organization_id: e.target.value})}>
              <option value="">Select...</option>
              {orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          </div>
          <div><label className="label">Year</label><input type="number" className="input" value={form.year} onChange={e => setForm({...form, year: parseInt(e.target.value)})} /></div>
        </div>
        <div><label className="label">Exam Name</label><input className="input" value={form.exam_name} onChange={e => setForm({...form, exam_name: e.target.value})} /></div>
        <div><label className="label">Paper PDF URL</label><input className="input" value={form.paper_pdf_url} onChange={e => setForm({...form, paper_pdf_url: e.target.value})} /></div>
        <div><label className="label">Answer Key URL</label><input className="input" value={form.answer_key_url} onChange={e => setForm({...form, answer_key_url: e.target.value})} /></div>
        <div><label className="label">Solution PDF URL</label><input className="input" value={form.solution_pdf_url} onChange={e => setForm({...form, solution_pdf_url: e.target.value})} /></div>
        <div><label className="label">Subjects (comma-separated)</label><input className="input" value={form.subjects.join(', ')} onChange={e => setForm({...form, subjects: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} /></div>
        <div><label className="label">Description</label><textarea className="input" rows={4} value={form.description} onChange={e => setForm({...form, description: e.target.value})} /></div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /> Active</label>
        <div className="flex gap-3">
          <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
          <button onClick={() => router.back()} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </div>
  );
}

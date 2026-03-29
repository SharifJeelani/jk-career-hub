// file: app/admin/syllabus/[id]/edit/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Save, Loader2, Trash2 } from 'lucide-react';

export default function EditSyllabusPage() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', slug: '', subjects: '[]', total_marks: '', total_questions: '', duration_minutes: '', pdf_url: '', preparation_tips: '', important_notes: '', organization_id: '', is_active: true });
  const [orgs, setOrgs] = useState<{id:string;name:string}[]>([]);

  useEffect(() => {
    Promise.all([
      fetch(`/api/syllabus`).then(r => r.json()),
      fetch('/api/organizations?limit=100').then(r => r.json()),
    ]).then(([syllabusRes, orgsRes]) => {
      if (orgsRes.success) setOrgs(orgsRes.data);
      const item = syllabusRes.data?.find((s: {id:string}) => s.id === params.id);
      if (item) setForm({
        title: item.title, slug: item.slug || '', subjects: JSON.stringify(item.subjects, null, 2),
        total_marks: item.total_marks?.toString() || '', total_questions: item.total_questions?.toString() || '',
        duration_minutes: item.duration_minutes?.toString() || '', pdf_url: item.pdf_url || '',
        preparation_tips: item.preparation_tips || '', important_notes: item.important_notes || '',
        organization_id: item.organization_id || '', is_active: item.is_active,
      });
      setLoading(false);
    });
  }, [params.id]);

  const handleSave = async () => {
    setSaving(true);
    let subjects;
    try { subjects = JSON.parse(form.subjects); } catch { alert('Invalid JSON for subjects'); setSaving(false); return; }
    const res = await fetch('/api/syllabus', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      id: params.id, title: form.title, slug: form.slug, subjects, total_marks: parseInt(form.total_marks) || null,
      total_questions: parseInt(form.total_questions) || null, duration_minutes: parseInt(form.duration_minutes) || null,
      pdf_url: form.pdf_url || null, preparation_tips: form.preparation_tips || null, important_notes: form.important_notes || null,
      organization_id: form.organization_id || null, is_active: form.is_active,
    })});
    const json = await res.json();
    if (json.success) { router.push('/admin/syllabus'); router.refresh(); } else alert(json.error);
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!confirm('Delete this syllabus?')) return;
    await fetch(`/api/syllabus?id=${params.id}`, { method: 'DELETE' });
    router.push('/admin/syllabus');
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary-500" /></div>;

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold">Edit Syllabus</h1>
      <div className="card space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div><label className="label">Title</label><input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input" /></div>
          <div><label className="label">Slug</label><input value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} className="input" /></div>
          <div><label className="label">Organization</label><select value={form.organization_id} onChange={e => setForm({...form, organization_id: e.target.value})} className="input"><option value="">None</option>{orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
          <div><label className="label">Total Marks</label><input type="number" value={form.total_marks} onChange={e => setForm({...form, total_marks: e.target.value})} className="input" /></div>
          <div><label className="label">Total Questions</label><input type="number" value={form.total_questions} onChange={e => setForm({...form, total_questions: e.target.value})} className="input" /></div>
          <div><label className="label">Duration (minutes)</label><input type="number" value={form.duration_minutes} onChange={e => setForm({...form, duration_minutes: e.target.value})} className="input" /></div>
        </div>
        <div><label className="label">PDF URL</label><input value={form.pdf_url} onChange={e => setForm({...form, pdf_url: e.target.value})} className="input" /></div>
        <div><label className="label">Subjects (JSON)</label><textarea value={form.subjects} onChange={e => setForm({...form, subjects: e.target.value})} className="input font-mono text-xs min-h-[150px]" rows={6} /></div>
        <div><label className="label">Preparation Tips</label><textarea value={form.preparation_tips} onChange={e => setForm({...form, preparation_tips: e.target.value})} className="input" rows={3} /></div>
        <div><label className="label">Important Notes</label><textarea value={form.important_notes} onChange={e => setForm({...form, important_notes: e.target.value})} className="input" rows={3} /></div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /><span className="text-sm">Active</span></label>
      </div>
      <div className="flex justify-between">
        <button onClick={handleDelete} className="btn-danger"><Trash2 className="h-4 w-4" /> Delete</button>
        <div className="flex gap-3">
          <button onClick={() => router.back()} className="btn-secondary">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save</button>
        </div>
      </div>
    </div>
  );
}

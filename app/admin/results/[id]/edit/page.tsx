// file: app/admin/results/[id]/edit/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Save, Loader2, Trash2 } from 'lucide-react';

const RESULT_TYPES = ['merit_list','shortlist','final','waiting','cut_off','score_card','provisional','revised'];

export default function EditResultPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [orgs, setOrgs] = useState<{id:string;name:string}[]>([]);
  const [form, setForm] = useState({ title: '', slug: '', result_type: 'merit_list', result_date: '', result_pdf_url: '', result_link: '', total_selected: '', remarks: '', organization_id: '', post_id: '', is_active: true });

  useEffect(() => {
    fetch('/api/organizations?limit=100').then(r => r.json()).then(j => { if (j.success) setOrgs(j.data); });
    if (!isNew) {
      fetch('/api/results').then(r => r.json()).then(j => {
        const item = j.data?.find((r: {id:string}) => r.id === params.id);
        if (item) setForm({ title: item.title, slug: item.slug || '', result_type: item.result_type || 'merit_list', result_date: item.result_date || '', result_pdf_url: item.result_pdf_url || '', result_link: item.result_link || '', total_selected: item.total_selected?.toString() || '', remarks: item.remarks || '', organization_id: item.organization_id || '', post_id: item.post_id || '', is_active: item.is_active });
        setLoading(false);
      });
    }
  }, [params.id, isNew]);

  const handleSave = async () => {
    setSaving(true);
    const body = { ...form, total_selected: parseInt(form.total_selected) || null, result_date: form.result_date || null, organization_id: form.organization_id || null, post_id: form.post_id || null, slug: form.slug || form.title.toLowerCase().replace(/\s+/g,'-').replace(/[^\w-]/g,'') };
    const method = isNew ? 'POST' : 'PUT';
    const payload = isNew ? body : { id: params.id, ...body };
    const res = await fetch('/api/results', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const json = await res.json();
    if (json.success) { router.push('/admin/results'); router.refresh(); } else alert(json.error);
    setSaving(false);
  };

  const handleDelete = async () => { if (!confirm('Delete?')) return; await fetch(`/api/results?id=${params.id}`, { method: 'DELETE' }); router.push('/admin/results'); };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary-500" /></div>;

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold">{isNew ? 'Add Result' : 'Edit Result'}</h1>
      <div className="card space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2"><label className="label">Title</label><input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input" required /></div>
          <div><label className="label">Slug</label><input value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} className="input" /></div>
          <div><label className="label">Result Type</label><select value={form.result_type} onChange={e => setForm({...form, result_type: e.target.value})} className="input">{RESULT_TYPES.map(t => <option key={t} value={t}>{t.replace(/_/g,' ')}</option>)}</select></div>
          <div><label className="label">Organization</label><select value={form.organization_id} onChange={e => setForm({...form, organization_id: e.target.value})} className="input"><option value="">None</option>{orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
          <div><label className="label">Result Date</label><input type="date" value={form.result_date} onChange={e => setForm({...form, result_date: e.target.value})} className="input" /></div>
          <div><label className="label">Total Selected</label><input type="number" value={form.total_selected} onChange={e => setForm({...form, total_selected: e.target.value})} className="input" /></div>
        </div>
        <div><label className="label">Result PDF URL</label><input value={form.result_pdf_url} onChange={e => setForm({...form, result_pdf_url: e.target.value})} className="input" /></div>
        <div><label className="label">Result Link</label><input value={form.result_link} onChange={e => setForm({...form, result_link: e.target.value})} className="input" /></div>
        <div><label className="label">Remarks</label><textarea value={form.remarks} onChange={e => setForm({...form, remarks: e.target.value})} className="input" rows={3} /></div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /><span className="text-sm">Active</span></label>
      </div>
      <div className="flex justify-between">
        {!isNew && <button onClick={handleDelete} className="btn-danger"><Trash2 className="h-4 w-4" /> Delete</button>}
        <div className="flex gap-3 ml-auto">
          <button onClick={() => router.back()} className="btn-secondary">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save</button>
        </div>
      </div>
    </div>
  );
}

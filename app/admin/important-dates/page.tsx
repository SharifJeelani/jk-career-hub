// file: app/admin/important-dates/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

interface ImportantDate { id: string; title: string; date: string; event_type: string; description: string; is_active: boolean; }

export default function AdminImportantDatesPage() {
  const [items, setItems] = useState<ImportantDate[]>([]);
  const [editing, setEditing] = useState<Partial<ImportantDate> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/important-dates').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const method = editing?.id ? 'PUT' : 'POST';
    const res = await fetch('/api/important-dates', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await fetch(`/api/important-dates?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Calendar className="h-6 w-6" /> Important Dates</h1>
        <button onClick={() => setEditing({ title: '', date: '', event_type: 'exam', description: '', is_active: true })} className="btn-primary"><Plus className="h-4 w-4" /> Add Date</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold">{editing.id ? 'Edit' : 'New'} Date</h2>
          <div><label className="label">Title *</label><input className="input" value={editing.title || ''} onChange={e => setEditing({...editing, title: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Date *</label><input type="date" className="input" value={editing.date || ''} onChange={e => setEditing({...editing, date: e.target.value})} /></div>
            <div><label className="label">Event Type</label>
              <select className="input" value={editing.event_type || 'exam'} onChange={e => setEditing({...editing, event_type: e.target.value})}>
                <option value="exam">Exam</option>
                <option value="result">Result</option>
                <option value="admission">Admission</option>
                <option value="deadline">Deadline</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div><label className="label">Description</label><textarea className="input" rows={2} value={editing.description || ''} onChange={e => setEditing({...editing, description: e.target.value})} /></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={editing.is_active ?? true} onChange={e => setEditing({...editing, is_active: e.target.checked})} /> Active</label>
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {items.map(d => (
          <div key={d.id} className="card flex items-center gap-4 py-2">
            <div className="text-center w-12 shrink-0">
              <p className="text-lg font-bold text-primary-400">{new Date(d.date).getDate()}</p>
              <p className="text-xs text-dark-400">{new Date(d.date).toLocaleDateString('en', { month: 'short' })}</p>
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{d.title}</p>
              <span className="badge-info text-xs">{d.event_type}</span>
            </div>
            <button onClick={() => setEditing(d)} className="btn-ghost text-xs">Edit</button>
            <button onClick={() => remove(d.id)} className="text-red-400 hover:text-red-300"><Trash2 className="h-3 w-3" /></button>
          </div>
        ))}
        {items.length === 0 && <div className="text-center text-dark-400 py-8">No dates yet.</div>}
      </div>
    </div>
  );
}

// file: app/admin/faqs/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { HelpCircle, Plus, Trash2 } from 'lucide-react';

interface FAQ { id: string; question: string; answer: string; category: string; display_order: number; is_active: boolean; }

export default function AdminFAQsPage() {
  const [items, setItems] = useState<FAQ[]>([]);
  const [editing, setEditing] = useState<Partial<FAQ> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/faqs').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const method = editing?.id ? 'PUT' : 'POST';
    const res = await fetch('/api/faqs', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this FAQ?')) return;
    await fetch(`/api/faqs?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><HelpCircle className="h-6 w-6" /> FAQs</h1>
        <button onClick={() => setEditing({ question: '', answer: '', category: 'general', display_order: items.length, is_active: true })} className="btn-primary"><Plus className="h-4 w-4" /> Add FAQ</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold">{editing.id ? 'Edit FAQ' : 'New FAQ'}</h2>
          <div><label className="label">Question *</label><input className="input" value={editing.question || ''} onChange={e => setEditing({...editing, question: e.target.value})} /></div>
          <div><label className="label">Answer *</label><textarea className="input" rows={4} value={editing.answer || ''} onChange={e => setEditing({...editing, answer: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Category</label><input className="input" value={editing.category || ''} onChange={e => setEditing({...editing, category: e.target.value})} /></div>
            <div><label className="label">Order</label><input type="number" className="input" value={editing.display_order || 0} onChange={e => setEditing({...editing, display_order: parseInt(e.target.value)})} /></div>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={editing.is_active ?? true} onChange={e => setEditing({...editing, is_active: e.target.checked})} /> Active</label>
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {items.map(faq => (
          <div key={faq.id} className="card">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="font-medium">{faq.question}</p>
                <p className="text-sm text-dark-400 mt-1">{faq.answer}</p>
                <span className="badge-info text-xs mt-2 inline-block">{faq.category}</span>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => setEditing(faq)} className="btn-ghost text-xs">Edit</button>
                <button onClick={() => remove(faq.id)} className="text-red-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="text-center text-dark-400 py-8">No FAQs yet.</div>}
      </div>
    </div>
  );
}

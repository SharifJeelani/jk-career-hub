// file: app/admin/testimonials/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { MessageSquare, Plus, Trash2, Star } from 'lucide-react';

interface Testimonial { id: string; name: string; role: string; content: string; avatar_url: string; rating: number; display_order: number; is_active: boolean; }

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [editing, setEditing] = useState<Partial<Testimonial> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/testimonials').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const method = editing?.id ? 'PUT' : 'POST';
    const res = await fetch('/api/testimonials', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    await fetch(`/api/testimonials?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><MessageSquare className="h-6 w-6" /> Testimonials</h1>
        <button onClick={() => setEditing({ name: '', role: '', content: '', avatar_url: '', rating: 5, display_order: items.length, is_active: true })} className="btn-primary"><Plus className="h-4 w-4" /> Add</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold">{editing.id ? 'Edit' : 'New'} Testimonial</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Name *</label><input className="input" value={editing.name || ''} onChange={e => setEditing({...editing, name: e.target.value})} /></div>
            <div><label className="label">Role/Title</label><input className="input" value={editing.role || ''} onChange={e => setEditing({...editing, role: e.target.value})} /></div>
          </div>
          <div><label className="label">Content *</label><textarea className="input" rows={3} value={editing.content || ''} onChange={e => setEditing({...editing, content: e.target.value})} /></div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="label">Avatar URL</label><input className="input" value={editing.avatar_url || ''} onChange={e => setEditing({...editing, avatar_url: e.target.value})} /></div>
            <div><label className="label">Rating (1-5)</label><input type="number" min={1} max={5} className="input" value={editing.rating || 5} onChange={e => setEditing({...editing, rating: parseInt(e.target.value)})} /></div>
            <div><label className="label">Order</label><input type="number" className="input" value={editing.display_order || 0} onChange={e => setEditing({...editing, display_order: parseInt(e.target.value)})} /></div>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={editing.is_active ?? true} onChange={e => setEditing({...editing, is_active: e.target.checked})} /> Active</label>
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-4">
        {items.map(t => (
          <div key={t.id} className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-xs text-dark-400">{t.role}</p>
              </div>
              <div className="flex gap-1">{Array.from({length: t.rating}).map((_, i) => <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}</div>
            </div>
            <p className="text-sm text-dark-300 mt-2">&ldquo;{t.content}&rdquo;</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => setEditing(t)} className="btn-ghost text-xs">Edit</button>
              <button onClick={() => remove(t.id)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="col-span-full text-center text-dark-400 py-8">No testimonials yet.</div>}
      </div>
    </div>
  );
}

// file: app/admin/categories/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Tag, Plus, Trash2 } from 'lucide-react';

interface Category { id: string; name: string; slug: string; description: string; icon: string; display_order: number; is_active: boolean; }

export default function AdminCategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Partial<Category> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/categories').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const method = editing?.id ? 'PUT' : 'POST';
    const res = await fetch('/api/categories', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await fetch(`/api/categories?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Tag className="h-6 w-6" /> Categories</h1>
        <button onClick={() => setEditing({ name: '', slug: '', description: '', icon: '', display_order: items.length, is_active: true })} className="btn-primary"><Plus className="h-4 w-4" /> Add</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold">{editing.id ? 'Edit' : 'New'} Category</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Name *</label><input className="input" value={editing.name || ''} onChange={e => setEditing({...editing, name: e.target.value})} /></div>
            <div><label className="label">Slug</label><input className="input" value={editing.slug || ''} onChange={e => setEditing({...editing, slug: e.target.value})} /></div>
          </div>
          <div><label className="label">Description</label><input className="input" value={editing.description || ''} onChange={e => setEditing({...editing, description: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Icon (lucide name)</label><input className="input" value={editing.icon || ''} onChange={e => setEditing({...editing, icon: e.target.value})} /></div>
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
        {items.map(c => (
          <div key={c.id} className="card flex items-center gap-3 py-2">
            <span className="flex-1 font-medium text-sm">{c.name}</span>
            <span className="text-xs text-dark-400">{c.slug}</span>
            <span className={`text-xs px-2 py-0.5 rounded ${c.is_active ? 'bg-green-500/20 text-green-400' : 'bg-dark-700 text-dark-400'}`}>{c.is_active ? 'On' : 'Off'}</span>
            <button onClick={() => setEditing(c)} className="btn-ghost text-xs">Edit</button>
            <button onClick={() => remove(c.id)} className="text-red-400 hover:text-red-300"><Trash2 className="h-3 w-3" /></button>
          </div>
        ))}
        {items.length === 0 && <div className="text-center text-dark-400 py-8">No categories yet.</div>}
      </div>
    </div>
  );
}

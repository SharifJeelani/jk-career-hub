// file: app/admin/banners/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Image, Plus, Trash2, GripVertical } from 'lucide-react';

interface Banner {
  id: string; title: string; image_url: string; link_url: string;
  display_order: number; is_active: boolean; start_date: string; end_date: string;
}

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [editing, setEditing] = useState<Partial<Banner> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/banners').then(r => r.json()).then(d => d.data && setBanners(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const method = editing?.id ? 'PUT' : 'POST';
    const res = await fetch('/api/banners', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this banner?')) return;
    await fetch(`/api/banners?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Image className="h-6 w-6" /> Banners</h1>
        <button onClick={() => setEditing({ title: '', image_url: '', link_url: '', display_order: banners.length, is_active: true, start_date: '', end_date: '' })} className="btn-primary"><Plus className="h-4 w-4" /> Add Banner</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold">{editing.id ? 'Edit Banner' : 'New Banner'}</h2>
          <div><label className="label">Title *</label><input className="input" value={editing.title || ''} onChange={e => setEditing({...editing, title: e.target.value})} /></div>
          <div><label className="label">Image URL *</label><input className="input" value={editing.image_url || ''} onChange={e => setEditing({...editing, image_url: e.target.value})} /></div>
          <div><label className="label">Link URL</label><input className="input" value={editing.link_url || ''} onChange={e => setEditing({...editing, link_url: e.target.value})} /></div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="label">Order</label><input type="number" className="input" value={editing.display_order || 0} onChange={e => setEditing({...editing, display_order: parseInt(e.target.value)})} /></div>
            <div><label className="label">Start Date</label><input type="date" className="input" value={editing.start_date || ''} onChange={e => setEditing({...editing, start_date: e.target.value})} /></div>
            <div><label className="label">End Date</label><input type="date" className="input" value={editing.end_date || ''} onChange={e => setEditing({...editing, end_date: e.target.value})} /></div>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={editing.is_active ?? true} onChange={e => setEditing({...editing, is_active: e.target.checked})} /> Active</label>
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {banners.map(b => (
          <div key={b.id} className="card flex items-center gap-4">
            <GripVertical className="h-4 w-4 text-dark-500 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{b.title}</p>
              <p className="text-xs text-dark-400 truncate">{b.image_url}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded ${b.is_active ? 'bg-green-500/20 text-green-400' : 'bg-dark-700 text-dark-400'}`}>{b.is_active ? 'Active' : 'Inactive'}</span>
            <button onClick={() => setEditing(b)} className="btn-ghost text-xs">Edit</button>
            <button onClick={() => remove(b.id)} className="text-red-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
        {banners.length === 0 && <div className="text-center text-dark-400 py-8">No banners yet.</div>}
      </div>
    </div>
  );
}

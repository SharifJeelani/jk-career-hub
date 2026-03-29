// file: app/admin/menus/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Menu, Plus, Trash2, GripVertical } from 'lucide-react';

interface MenuItem { id: string; title: string; url: string; location: string; parent_id: string | null; display_order: number; is_active: boolean; icon: string; }

export default function AdminMenusPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [editing, setEditing] = useState<Partial<MenuItem> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/menus').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const method = editing?.id ? 'PUT' : 'POST';
    const res = await fetch('/api/menus', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this menu item?')) return;
    await fetch(`/api/menus?id=${id}`, { method: 'DELETE' });
    load();
  };

  const locations = ['header', 'footer', 'mobile_bottom', 'sidebar'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Menu className="h-6 w-6" /> Menu Builder</h1>
        <button onClick={() => setEditing({ title: '', url: '/', location: 'header', parent_id: null, display_order: items.length, is_active: true, icon: '' })} className="btn-primary"><Plus className="h-4 w-4" /> Add Item</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold">{editing.id ? 'Edit' : 'New'} Menu Item</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Title *</label><input className="input" value={editing.title || ''} onChange={e => setEditing({...editing, title: e.target.value})} /></div>
            <div><label className="label">URL *</label><input className="input" value={editing.url || ''} onChange={e => setEditing({...editing, url: e.target.value})} /></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="label">Location</label>
              <select className="input" value={editing.location || 'header'} onChange={e => setEditing({...editing, location: e.target.value})}>
                {locations.map(l => <option key={l} value={l}>{l.replace(/_/g, ' ')}</option>)}
              </select>
            </div>
            <div><label className="label">Icon (lucide name)</label><input className="input" value={editing.icon || ''} onChange={e => setEditing({...editing, icon: e.target.value})} /></div>
            <div><label className="label">Order</label><input type="number" className="input" value={editing.display_order || 0} onChange={e => setEditing({...editing, display_order: parseInt(e.target.value)})} /></div>
          </div>
          <div><label className="label">Parent</label>
            <select className="input" value={editing.parent_id || ''} onChange={e => setEditing({...editing, parent_id: e.target.value || null})}>
              <option value="">None (top level)</option>
              {items.filter(i => !i.parent_id && i.id !== editing.id).map(i => <option key={i.id} value={i.id}>{i.title}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={editing.is_active ?? true} onChange={e => setEditing({...editing, is_active: e.target.checked})} /> Active</label>
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}
      {locations.map(loc => {
        const locItems = items.filter(i => i.location === loc);
        if (locItems.length === 0) return null;
        return (
          <div key={loc} className="space-y-2">
            <h2 className="font-semibold text-sm text-dark-400 uppercase tracking-wider">{loc.replace(/_/g, ' ')}</h2>
            {locItems.map(item => (
              <div key={item.id} className="card flex items-center gap-3 py-2">
                <GripVertical className="h-4 w-4 text-dark-500 shrink-0" />
                {item.parent_id && <span className="text-dark-500 text-xs">└</span>}
                <span className="flex-1 font-medium text-sm">{item.title}</span>
                <span className="text-xs text-dark-400">{item.url}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${item.is_active ? 'bg-green-500/20 text-green-400' : 'bg-dark-700 text-dark-400'}`}>{item.is_active ? 'On' : 'Off'}</span>
                <button onClick={() => setEditing(item)} className="btn-ghost text-xs">Edit</button>
                <button onClick={() => remove(item.id)} className="text-red-400 hover:text-red-300"><Trash2 className="h-3 w-3" /></button>
              </div>
            ))}
          </div>
        );
      })}
      {items.length === 0 && <div className="text-center text-dark-400 py-8">No menu items yet.</div>}
    </div>
  );
}

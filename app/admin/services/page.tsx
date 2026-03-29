// file: app/admin/services/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Briefcase, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/formatters';

interface Service { id: string; title: string; description: string; price: number; duration: string; features: string[]; is_active: boolean; display_order: number; }

export default function AdminServicesPage() {
  const [items, setItems] = useState<Service[]>([]);
  const [editing, setEditing] = useState<Partial<Service> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/services').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const method = editing?.id ? 'PUT' : 'POST';
    const res = await fetch('/api/services', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    await fetch(`/api/services?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Briefcase className="h-6 w-6" /> Coaching Services</h1>
        <button onClick={() => setEditing({ title: '', description: '', price: 0, duration: '', features: [], is_active: true, display_order: items.length })} className="btn-primary"><Plus className="h-4 w-4" /> Add Service</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold">{editing.id ? 'Edit' : 'New'} Service</h2>
          <div><label className="label">Title *</label><input className="input" value={editing.title || ''} onChange={e => setEditing({...editing, title: e.target.value})} /></div>
          <div><label className="label">Description</label><textarea className="input" rows={3} value={editing.description || ''} onChange={e => setEditing({...editing, description: e.target.value})} /></div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="label">Price (INR)</label><input type="number" className="input" value={editing.price || 0} onChange={e => setEditing({...editing, price: parseFloat(e.target.value)})} /></div>
            <div><label className="label">Duration</label><input className="input" value={editing.duration || ''} onChange={e => setEditing({...editing, duration: e.target.value})} placeholder="e.g. 3 months" /></div>
            <div><label className="label">Order</label><input type="number" className="input" value={editing.display_order || 0} onChange={e => setEditing({...editing, display_order: parseInt(e.target.value)})} /></div>
          </div>
          <div><label className="label">Features (one per line)</label><textarea className="input" rows={4} value={(editing.features || []).join('\n')} onChange={e => setEditing({...editing, features: e.target.value.split('\n').filter(Boolean)})} /></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={editing.is_active ?? true} onChange={e => setEditing({...editing, is_active: e.target.checked})} /> Active</label>
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(s => (
          <div key={s.id} className="card">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-2xl font-bold text-primary-400 mt-1">{formatCurrency(s.price)}</p>
            {s.duration && <p className="text-xs text-dark-400">{s.duration}</p>}
            {s.description && <p className="text-sm text-dark-300 mt-2">{s.description}</p>}
            {s.features && s.features.length > 0 && (
              <ul className="text-sm text-dark-300 mt-2 space-y-1">
                {(s.features as string[]).map((f, i) => <li key={i} className="flex items-start gap-1"><span className="text-green-400 mt-0.5">✓</span>{f}</li>)}
              </ul>
            )}
            <div className="flex gap-2 mt-3">
              <button onClick={() => setEditing(s)} className="btn-ghost text-xs">Edit</button>
              <button onClick={() => remove(s.id)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="col-span-full text-center text-dark-400 py-8">No services yet.</div>}
      </div>
    </div>
  );
}

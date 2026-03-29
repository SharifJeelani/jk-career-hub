// file: app/admin/notifications/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, Send } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

interface Notification { id: string; title: string; message: string; type: string; link_url: string; is_read: boolean; created_at: string; }

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<Notification[]>([]);
  const [editing, setEditing] = useState<Partial<Notification> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch('/api/notifications').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/notifications', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing) });
    const data = await res.json();
    setSaving(false);
    if (data.success) { setEditing(null); load(); }
    else alert(data.error);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this notification?')) return;
    await fetch(`/api/notifications?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Bell className="h-6 w-6" /> Notifications</h1>
        <button onClick={() => setEditing({ title: '', message: '', type: 'general', link_url: '' })} className="btn-primary"><Plus className="h-4 w-4" /> Send Notification</button>
      </div>
      {editing && (
        <div className="card space-y-4">
          <h2 className="font-semibold flex items-center gap-2"><Send className="h-4 w-4" /> New Notification</h2>
          <div><label className="label">Title *</label><input className="input" value={editing.title || ''} onChange={e => setEditing({...editing, title: e.target.value})} /></div>
          <div><label className="label">Message *</label><textarea className="input" rows={3} value={editing.message || ''} onChange={e => setEditing({...editing, message: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Type</label>
              <select className="input" value={editing.type || 'general'} onChange={e => setEditing({...editing, type: e.target.value})}>
                <option value="general">General</option>
                <option value="new_post">New Post</option>
                <option value="result">Result</option>
                <option value="deadline">Deadline</option>
                <option value="update">Update</option>
              </select>
            </div>
            <div><label className="label">Link URL</label><input className="input" value={editing.link_url || ''} onChange={e => setEditing({...editing, link_url: e.target.value})} /></div>
          </div>
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="btn-primary"><Send className="h-4 w-4" />{saving ? 'Sending...' : 'Send'}</button>
            <button onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-dark-700">
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Title</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Type</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Date</th>
            <th className="text-right py-3 px-4 text-dark-400 font-medium">Actions</th>
          </tr></thead>
          <tbody>
            {items.map(n => (
              <tr key={n.id} className="border-b border-dark-800 hover:bg-dark-800/50">
                <td className="py-3 px-4"><p className="font-medium">{n.title}</p><p className="text-xs text-dark-400 truncate max-w-xs">{n.message}</p></td>
                <td className="py-3 px-4"><span className="badge-info text-xs">{n.type}</span></td>
                <td className="py-3 px-4 text-dark-400">{formatDate(n.created_at)}</td>
                <td className="py-3 px-4 text-right"><button onClick={() => remove(n.id)} className="text-red-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={4} className="py-8 text-center text-dark-400">No notifications sent yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

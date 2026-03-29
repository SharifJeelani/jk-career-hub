// file: app/admin/contacts/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Mail, Trash2, Eye } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

interface Contact { id: string; name: string; email: string; phone: string; subject: string; message: string; status: string; created_at: string; }

export default function AdminContactsPage() {
  const [items, setItems] = useState<Contact[]>([]);
  const [selected, setSelected] = useState<Contact | null>(null);

  const load = () => fetch('/api/contacts').then(r => r.json()).then(d => d.data && setItems(d.data));
  useEffect(() => { load(); }, []);

  const markRead = async (c: Contact) => {
    setSelected(c);
    if (c.status !== 'read') {
      await fetch('/api/contacts', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: c.id, status: 'read' }) });
      load();
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    await fetch(`/api/contacts?id=${id}`, { method: 'DELETE' });
    setSelected(null);
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Mail className="h-6 w-6" /> Contact Messages</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-dark-700">
              <th className="text-left py-3 px-4 text-dark-400 font-medium">From</th>
              <th className="text-left py-3 px-4 text-dark-400 font-medium">Subject</th>
              <th className="text-left py-3 px-4 text-dark-400 font-medium">Date</th>
              <th className="text-right py-3 px-4 text-dark-400 font-medium">Actions</th>
            </tr></thead>
            <tbody>
              {items.map(c => (
                <tr key={c.id} className={`border-b border-dark-800 hover:bg-dark-800/50 cursor-pointer ${c.status !== 'read' ? 'bg-dark-800/30' : ''}`} onClick={() => markRead(c)}>
                  <td className="py-3 px-4"><p className={`${c.status !== 'read' ? 'font-bold' : 'font-medium'}`}>{c.name}</p><p className="text-xs text-dark-400">{c.email}</p></td>
                  <td className="py-3 px-4 text-dark-300">{c.subject || '(no subject)'}</td>
                  <td className="py-3 px-4 text-dark-400 text-xs">{formatDate(c.created_at)}</td>
                  <td className="py-3 px-4 text-right"><button onClick={(e) => { e.stopPropagation(); remove(c.id); }} className="text-red-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button></td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={4} className="py-8 text-center text-dark-400">No messages yet.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="card">
          {selected ? (
            <div className="space-y-3">
              <h2 className="font-semibold">{selected.subject || '(no subject)'}</h2>
              <div className="text-sm text-dark-400">
                <p><strong>From:</strong> {selected.name}</p>
                <p><strong>Email:</strong> {selected.email}</p>
                {selected.phone && <p><strong>Phone:</strong> {selected.phone}</p>}
                <p><strong>Date:</strong> {formatDate(selected.created_at)}</p>
              </div>
              <div className="border-t border-dark-700 pt-3">
                <p className="text-sm text-dark-200 whitespace-pre-wrap">{selected.message}</p>
              </div>
            </div>
          ) : (
            <div className="text-center text-dark-400 py-8"><Eye className="h-8 w-8 mx-auto mb-2 opacity-50" /><p>Select a message to view</p></div>
          )}
        </div>
      </div>
    </div>
  );
}

// file: app/admin/users/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Users, Shield } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

interface UserItem { id: string; name: string; email: string; phone: string; role: string; district: string; is_active: boolean; created_at: string; }

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [filter, setFilter] = useState('');
  const [saving, setSaving] = useState<string | null>(null);

  const load = () => {
    const url = filter ? `/api/users?role=${filter}` : '/api/users';
    fetch(url).then(r => r.json()).then(d => d.data && setUsers(d.data));
  };
  useEffect(() => { load(); }, [filter]);

  const updateRole = async (id: string, role: string) => {
    setSaving(id);
    const res = await fetch('/api/users', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, role }) });
    const data = await res.json();
    setSaving(null);
    if (data.success) load();
    else alert(data.error);
  };

  const toggleActive = async (id: string, is_active: boolean) => {
    await fetch('/api/users', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, is_active }) });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Users className="h-6 w-6" /> Users</h1>
        <select className="input w-auto" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
          <option value="user">User</option>
        </select>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-dark-700">
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Name</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Email</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">District</th>
            <th className="text-center py-3 px-4 text-dark-400 font-medium">Role</th>
            <th className="text-center py-3 px-4 text-dark-400 font-medium">Status</th>
            <th className="text-left py-3 px-4 text-dark-400 font-medium">Joined</th>
          </tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b border-dark-800 hover:bg-dark-800/50">
                <td className="py-3 px-4 font-medium">{u.name || '—'}</td>
                <td className="py-3 px-4 text-dark-400">{u.email || u.phone || '—'}</td>
                <td className="py-3 px-4 text-dark-400">{u.district || '—'}</td>
                <td className="py-3 px-4 text-center">
                  <select className="input w-auto text-xs py-1" value={u.role} disabled={saving === u.id} onChange={e => updateRole(u.id, e.target.value)}>
                    <option value="user">User</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-center">
                  <button onClick={() => toggleActive(u.id, !u.is_active)} className={`text-xs px-2 py-0.5 rounded ${u.is_active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {u.is_active ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td className="py-3 px-4 text-dark-400 text-xs">{formatDate(u.created_at)}</td>
              </tr>
            ))}
            {users.length === 0 && <tr><td colSpan={6} className="py-8 text-center text-dark-400">No users found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

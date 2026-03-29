// file: app/dashboard/settings/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Settings, Save } from 'lucide-react';
import { JK_DISTRICTS } from '@/lib/types/common';

export default function UserSettingsPage() {
  const [profile, setProfile] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/user/profile').then(r => r.json()).then(d => {
      if (d.data) setProfile(d.data);
    });
  }, []);

  const save = async () => {
    setSaving(true);
    const res = await fetch('/api/user/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: profile.name, phone: profile.phone, district: profile.district,
        education_level: profile.education_level, interests: profile.interests,
      }),
    });
    const data = await res.json();
    setSaving(false);
    if (data.success) setMessage('Profile updated successfully!');
    else setMessage(data.error || 'Failed to update');
    setTimeout(() => setMessage(''), 3000);
  };

  if (!profile) return <div className="text-center text-dark-400 py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Settings className="h-6 w-6" /> Profile Settings</h1>
      {message && <div className="card bg-primary-500/10 border-primary-500/30 text-sm">{message}</div>}
      <div className="card space-y-4 max-w-xl">
        <div><label className="label">Name</label><input className="input" value={profile.name || ''} onChange={e => setProfile({...profile, name: e.target.value})} /></div>
        <div><label className="label">Email</label><input className="input" value={profile.email || ''} disabled /></div>
        <div><label className="label">Phone</label><input className="input" value={profile.phone || ''} onChange={e => setProfile({...profile, phone: e.target.value})} /></div>
        <div><label className="label">District</label>
          <select className="input" value={profile.district || ''} onChange={e => setProfile({...profile, district: e.target.value})}>
            <option value="">Select District</option>
            {JK_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div><label className="label">Education Level</label>
          <select className="input" value={profile.education_level || ''} onChange={e => setProfile({...profile, education_level: e.target.value})}>
            <option value="">Select...</option>
            <option value="10th">10th Pass</option>
            <option value="12th">12th Pass</option>
            <option value="graduate">Graduate</option>
            <option value="post_graduate">Post Graduate</option>
            <option value="phd">PhD</option>
          </select>
        </div>
        <div><label className="label">Interests (comma-separated)</label>
          <input className="input" value={(profile.interests || []).join(', ')} onChange={e => setProfile({...profile, interests: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean)})} placeholder="e.g. teaching, banking, police" />
        </div>
        <button onClick={save} disabled={saving} className="btn-primary"><Save className="h-4 w-4" />{saving ? 'Saving...' : 'Save Changes'}</button>
      </div>
    </div>
  );
}

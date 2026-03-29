// file: components/admin/NotificationComposer.tsx
'use client';
import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import { Send, Bell } from 'lucide-react';

interface NotificationComposerProps {
  isOpen: boolean;
  onClose: () => void;
  onSend?: () => void;
}

export default function NotificationComposer({ isOpen, onClose, onSend }: NotificationComposerProps) {
  const [form, setForm] = useState({ title: '', message: '', type: 'general', link_url: '' });
  const [sending, setSending] = useState(false);
  const [channels, setChannels] = useState({ inApp: true, telegram: false });

  const send = async () => {
    if (!form.title || !form.message) return;
    setSending(true);

    // Send in-app notification
    if (channels.inApp) {
      await fetch('/api/notifications', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    }

    // Send Telegram
    if (channels.telegram) {
      await fetch('/api/notifications/telegram', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: form.title, message: form.message, link_url: form.link_url }) });
    }

    setSending(false);
    setForm({ title: '', message: '', type: 'general', link_url: '' });
    onSend?.();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Send Notification" size="md">
      <div className="space-y-4">
        <div><label className="label">Title *</label><input className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
        <div><label className="label">Message *</label><textarea className="input" rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})} /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Type</label>
            <select className="input" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
              <option value="general">General</option>
              <option value="new_post">New Post</option>
              <option value="result">Result</option>
              <option value="deadline">Deadline</option>
            </select>
          </div>
          <div><label className="label">Link URL</label><input className="input" value={form.link_url} onChange={e => setForm({...form, link_url: e.target.value})} /></div>
        </div>
        <div className="space-y-2">
          <p className="label">Channels</p>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={channels.inApp} onChange={e => setChannels({...channels, inApp: e.target.checked})} /><Bell className="h-4 w-4" /> In-App Notification</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={channels.telegram} onChange={e => setChannels({...channels, telegram: e.target.checked})} /><Send className="h-4 w-4" /> Telegram Channel</label>
        </div>
        <div className="flex gap-3">
          <button onClick={send} disabled={sending || !form.title || !form.message} className="btn-primary"><Send className="h-4 w-4" />{sending ? 'Sending...' : 'Send'}</button>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </Modal>
  );
}

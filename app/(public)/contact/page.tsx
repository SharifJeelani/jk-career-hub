// file: app/(public)/contact/page.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Send, Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const res = await fetch('/api/contacts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    if (data.success) { setStatus('sent'); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }
    else { setStatus('error'); alert(data.error); }
  };

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">Contact</span>
      </nav>
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold mb-6">Get In Touch</h1>
          {status === 'sent' ? (
            <div className="card text-center py-12">
              <div className="text-green-400 text-4xl mb-4">✓</div>
              <h2 className="text-xl font-bold mb-2">Message Sent!</h2>
              <p className="text-dark-400">Thank you for reaching out. We&apos;ll get back to you soon.</p>
              <button onClick={() => setStatus('idle')} className="btn-primary mt-4">Send Another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="card space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label">Name *</label><input className="input" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
                <div><label className="label">Email *</label><input type="email" className="input" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
                <div><label className="label">Subject</label><input className="input" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} /></div>
              </div>
              <div><label className="label">Message *</label><textarea className="input" rows={5} required value={form.message} onChange={e => setForm({...form, message: e.target.value})} /></div>
              <button type="submit" disabled={status === 'sending'} className="btn-primary"><Send className="h-4 w-4" />{status === 'sending' ? 'Sending...' : 'Send Message'}</button>
            </form>
          )}
        </div>
        <div className="space-y-4">
          <div className="card">
            <h2 className="font-semibold mb-3">Contact Info</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2"><Mail className="h-4 w-4 text-primary-400 mt-0.5 shrink-0" /><div><p className="text-dark-400">Email</p><a href="mailto:akhoonsharif@gmail.com" className="hover:text-primary-400 transition-colors">akhoonsharif@gmail.com</a></div></div>
              <div className="flex items-start gap-2"><Phone className="h-4 w-4 text-primary-400 mt-0.5 shrink-0" /><div><p className="text-dark-400">Phone / WhatsApp</p><a href="tel:+919622773640" className="hover:text-primary-400 transition-colors">+91 9622773640</a></div></div>
              <div className="flex items-start gap-2"><svg className="h-4 w-4 text-primary-400 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.256 14.4l-2.965-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.565 2.186z"/></svg><div><p className="text-dark-400">Telegram</p><a href="https://t.me/+919622773640" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">+91 9622773640</a></div></div>
              <div className="flex items-start gap-2"><MapPin className="h-4 w-4 text-primary-400 mt-0.5 shrink-0" /><div><p className="text-dark-400">Address</p><p>Jammu & Kashmir, India</p></div></div>
            </div>
          </div>
          <div className="card">
            <h2 className="font-semibold mb-2">Quick Response</h2>
            <p className="text-sm text-dark-400">We typically respond within 24 hours. For urgent queries, please call us directly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

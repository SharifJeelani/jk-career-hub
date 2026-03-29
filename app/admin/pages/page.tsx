// file: app/admin/pages/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Globe, Plus, Save, Loader2, Trash2, Edit3 } from 'lucide-react';

interface PageItem {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  is_published: boolean;
  display_order: number;
  created_at: string;
}

export default function AdminPagesPage() {
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPage, setEditingPage] = useState<PageItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', slug: '', content: '', is_published: true, display_order: 0 });

  useEffect(() => { fetchPages(); }, []);

  const fetchPages = async () => {
    setLoading(true);
    const res = await fetch('/api/pages');
    const json = await res.json();
    if (json.success) setPages(json.data);
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const method = editingPage ? 'PUT' : 'POST';
    const body = editingPage ? { id: editingPage.id, ...form } : form;
    const res = await fetch('/api/pages', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const json = await res.json();
    if (json.success) {
      setEditingPage(null);
      setForm({ title: '', slug: '', content: '', is_published: true, display_order: 0 });
      fetchPages();
    } else {
      alert(json.error);
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this page?')) return;
    await fetch(`/api/pages?id=${id}`, { method: 'DELETE' });
    fetchPages();
  };

  const startEdit = (page: PageItem) => {
    setEditingPage(page);
    setForm({ title: page.title, slug: page.slug, content: page.content || '', is_published: page.is_published, display_order: page.display_order });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Globe className="h-6 w-6" /> Pages</h1>
        <button onClick={() => { setEditingPage(null); setForm({ title: '', slug: '', content: '', is_published: true, display_order: 0 }); }} className="btn-primary">
          <Plus className="h-4 w-4" /> New Page
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="card space-y-4">
          <h2 className="font-semibold">{editingPage ? 'Edit Page' : 'Create Page'}</h2>
          <div>
            <label className="label">Title</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: editingPage ? form.slug : e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') })} className="input" />
          </div>
          <div>
            <label className="label">Slug</label>
            <input type="text" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="input" />
          </div>
          <div>
            <label className="label">Content (HTML)</label>
            <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="input min-h-[200px] font-mono text-xs" rows={8} />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="rounded" /><span className="text-sm">Published</span></label>
            <div>
              <label className="label">Order</label>
              <input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: parseInt(e.target.value) || 0 })} className="input w-20" />
            </div>
          </div>
          <button onClick={handleSave} disabled={saving || !form.title} className="btn-primary">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {editingPage ? 'Update' : 'Create'} Page
          </button>
        </div>

        {/* List */}
        <div className="card">
          <h2 className="font-semibold mb-4">All Pages</h2>
          {loading ? <Loader2 className="h-6 w-6 animate-spin mx-auto" /> : (
            <div className="space-y-2">
              {pages.map((page) => (
                <div key={page.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-dark-800/50">
                  <div>
                    <p className="text-sm font-medium">{page.title}</p>
                    <p className="text-xs text-dark-400">/{page.slug}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={page.is_published ? 'badge-success text-xs' : 'badge-warning text-xs'}>
                      {page.is_published ? 'Published' : 'Draft'}
                    </span>
                    <button onClick={() => startEdit(page)} className="btn-ghost text-xs"><Edit3 className="h-3 w-3" /></button>
                    <button onClick={() => handleDelete(page.id)} className="btn-ghost text-xs text-red-400"><Trash2 className="h-3 w-3" /></button>
                  </div>
                </div>
              ))}
              {pages.length === 0 && <p className="text-dark-400 text-sm">No pages yet.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

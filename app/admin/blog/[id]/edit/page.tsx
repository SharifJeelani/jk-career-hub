// file: app/admin/blog/[id]/edit/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function EditBlogPostPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', content: '', cover_image_url: '',
    category: '', tags: [] as string[], is_published: false, meta_title: '', meta_description: '',
  });

  useEffect(() => {
    if (!isNew) {
      fetch('/api/blog').then(r => r.json()).then(d => {
        if (d.data) {
          const post = d.data.find((p: any) => p.id === params.id);
          if (post) setForm({
            title: post.title || '', slug: post.slug || '', excerpt: post.excerpt || '',
            content: post.content || '', cover_image_url: post.cover_image_url || '',
            category: post.category || '', tags: post.tags || [],
            is_published: post.is_published ?? false, meta_title: post.meta_title || '',
            meta_description: post.meta_description || '',
          });
        }
        setLoading(false);
      });
    }
  }, [isNew, params.id]);

  const save = async () => {
    setSaving(true);
    const method = isNew ? 'POST' : 'PUT';
    const body = isNew ? form : { id: params.id, ...form };
    const res = await fetch('/api/blog', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    setSaving(false);
    if (data.success) router.push('/admin/blog');
    else alert(data.error);
  };

  if (loading) return <div className="p-8 text-center text-dark-400">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{isNew ? 'New Blog Post' : 'Edit Blog Post'}</h1>
      <div className="card space-y-4">
        <div><label className="label">Title *</label><input className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
        <div><label className="label">Slug</label><input className="input" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} placeholder="Auto-generated if empty" /></div>
        <div><label className="label">Excerpt</label><textarea className="input" rows={2} value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} /></div>
        <div><label className="label">Content *</label><textarea className="input font-mono text-sm" rows={16} value={form.content} onChange={e => setForm({...form, content: e.target.value})} /></div>
        <div><label className="label">Cover Image URL</label><input className="input" value={form.cover_image_url} onChange={e => setForm({...form, cover_image_url: e.target.value})} /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Category</label><input className="input" value={form.category} onChange={e => setForm({...form, category: e.target.value})} /></div>
          <div><label className="label">Tags (comma-separated)</label><input className="input" value={form.tags.join(', ')} onChange={e => setForm({...form, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} /></div>
        </div>
        <div><label className="label">Meta Title</label><input className="input" value={form.meta_title} onChange={e => setForm({...form, meta_title: e.target.value})} /></div>
        <div><label className="label">Meta Description</label><textarea className="input" rows={2} value={form.meta_description} onChange={e => setForm({...form, meta_description: e.target.value})} /></div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_published} onChange={e => setForm({...form, is_published: e.target.checked})} /> Published</label>
        <div className="flex gap-3">
          <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
          <button onClick={() => router.back()} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </div>
  );
}

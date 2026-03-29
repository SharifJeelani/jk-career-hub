// file: components/admin/OrgForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { generateSlug } from '@/lib/utils/slug';
import { ORG_TYPE_LABELS } from '@/lib/types/common';
import type { OrgType } from '@/lib/types/common';
import type { Organization } from '@/lib/types/database';
import { Save, Loader2, Trash2, Plus, X } from 'lucide-react';

interface OrgFormProps {
  organization?: Organization;
  mode: 'create' | 'edit';
}

export default function OrgForm({ organization, mode }: OrgFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState({
    name: organization?.name || '',
    full_name: organization?.full_name || '',
    slug: organization?.slug || '',
    type: (organization?.type || 'govt_board') as OrgType,
    category: organization?.category || '',
    description: organization?.description || '',
    logo_url: organization?.logo_url || '',
    cover_image_url: organization?.cover_image_url || '',
    website: organization?.website || '',
    address: organization?.address || '',
    helpline_numbers: organization?.helpline_numbers || [],
    email_contacts: organization?.email_contacts || [],
    social_links: organization?.social_links || {},
    meta_tags: organization?.meta_tags || [],
    is_featured: organization?.is_featured || false,
    display_order: organization?.display_order || 0,
    is_active: organization?.is_active ?? true,
  });

  const [newTag, setNewTag] = useState('');

  const updateForm = (field: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNameChange = (name: string) => {
    updateForm('name', name);
    if (mode === 'create') {
      updateForm('slug', generateSlug(name));
    }
  };

  const addHelpline = () => {
    updateForm('helpline_numbers', [...form.helpline_numbers, { label: '', number: '' }]);
  };

  const updateHelpline = (idx: number, field: string, value: string) => {
    const updated = [...form.helpline_numbers];
    updated[idx] = { ...updated[idx], [field]: value };
    updateForm('helpline_numbers', updated);
  };

  const removeHelpline = (idx: number) => {
    updateForm('helpline_numbers', form.helpline_numbers.filter((_, i) => i !== idx));
  };

  const addEmailContact = () => {
    updateForm('email_contacts', [...form.email_contacts, { label: '', email: '' }]);
  };

  const updateEmailContact = (idx: number, field: string, value: string) => {
    const updated = [...form.email_contacts];
    updated[idx] = { ...updated[idx], [field]: value };
    updateForm('email_contacts', updated);
  };

  const removeEmailContact = (idx: number) => {
    updateForm('email_contacts', form.email_contacts.filter((_, i) => i !== idx));
  };

  const addTag = () => {
    if (newTag.trim() && !form.meta_tags.includes(newTag.trim())) {
      updateForm('meta_tags', [...form.meta_tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    updateForm('meta_tags', form.meta_tags.filter((t) => t !== tag));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = '/api/organizations';
      const method = mode === 'create' ? 'POST' : 'PUT';
      const body = mode === 'edit' ? { id: organization?.id, ...form } : form;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const json = await res.json();
      if (json.success) {
        router.push('/admin/organizations');
        router.refresh();
      } else {
        alert(`Error: ${json.error}`);
      }
    } catch (err) {
      alert(`Error: ${(err as Error).message}`);
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this organization?')) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/organizations?id=${organization?.id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        router.push('/admin/organizations');
        router.refresh();
      } else {
        alert(`Error: ${json.error}`);
      }
    } catch (err) {
      alert(`Error: ${(err as Error).message}`);
    }
    setDeleting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      {/* Basic Info */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-lg">Basic Information</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Short Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className="input"
              required
              placeholder="e.g., JKSSB"
            />
          </div>
          <div>
            <label className="label">Full Name</label>
            <input
              type="text"
              value={form.full_name}
              onChange={(e) => updateForm('full_name', e.target.value)}
              className="input"
              placeholder="e.g., J&K Services Selection Board"
            />
          </div>
          <div>
            <label className="label">Slug *</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => updateForm('slug', e.target.value)}
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">Type *</label>
            <select
              value={form.type}
              onChange={(e) => updateForm('type', e.target.value)}
              className="input"
              required
            >
              {Object.entries(ORG_TYPE_LABELS).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Category</label>
            <select
              value={form.category}
              onChange={(e) => updateForm('category', e.target.value)}
              className="input"
            >
              <option value="">Select category</option>
              <option value="j&k_state">J&K State</option>
              <option value="university">University</option>
              <option value="central">Central Government</option>
            </select>
          </div>
          <div>
            <label className="label">Website</label>
            <input
              type="url"
              value={form.website}
              onChange={(e) => updateForm('website', e.target.value)}
              className="input"
              placeholder="https://..."
            />
          </div>
        </div>
        <div>
          <label className="label">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => updateForm('description', e.target.value)}
            className="input min-h-[100px]"
            rows={3}
          />
        </div>
      </div>

      {/* Images */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-lg">Images</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Logo URL</label>
            <input
              type="text"
              value={form.logo_url}
              onChange={(e) => updateForm('logo_url', e.target.value)}
              className="input"
              placeholder="Upload or paste URL"
            />
          </div>
          <div>
            <label className="label">Cover Image URL</label>
            <input
              type="text"
              value={form.cover_image_url}
              onChange={(e) => updateForm('cover_image_url', e.target.value)}
              className="input"
            />
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-lg">Contact Information</h2>
        <div>
          <label className="label">Address</label>
          <textarea
            value={form.address}
            onChange={(e) => updateForm('address', e.target.value)}
            className="input"
            rows={2}
          />
        </div>

        {/* Helpline Numbers */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label mb-0">Helpline Numbers</label>
            <button type="button" onClick={addHelpline} className="btn-ghost text-xs">
              <Plus className="h-3 w-3" /> Add
            </button>
          </div>
          {form.helpline_numbers.map((h, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input
                type="text"
                value={h.label}
                onChange={(e) => updateHelpline(i, 'label', e.target.value)}
                className="input flex-1"
                placeholder="Label (e.g., Helpline)"
              />
              <input
                type="text"
                value={h.number}
                onChange={(e) => updateHelpline(i, 'number', e.target.value)}
                className="input flex-1"
                placeholder="Number"
              />
              <button type="button" onClick={() => removeHelpline(i)} className="btn-ghost text-red-400">
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Email Contacts */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label mb-0">Email Contacts</label>
            <button type="button" onClick={addEmailContact} className="btn-ghost text-xs">
              <Plus className="h-3 w-3" /> Add
            </button>
          </div>
          {form.email_contacts.map((ec, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input
                type="text"
                value={ec.label}
                onChange={(e) => updateEmailContact(i, 'label', e.target.value)}
                className="input flex-1"
                placeholder="Label"
              />
              <input
                type="email"
                value={ec.email}
                onChange={(e) => updateEmailContact(i, 'email', e.target.value)}
                className="input flex-1"
                placeholder="Email"
              />
              <button type="button" onClick={() => removeEmailContact(i)} className="btn-ghost text-red-400">
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tags & Settings */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-lg">Tags & Settings</h2>
        <div>
          <label className="label">Meta Tags</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              className="input flex-1"
              placeholder="Add tag..."
            />
            <button type="button" onClick={addTag} className="btn-secondary">Add</button>
          </div>
          <div className="flex flex-wrap gap-1">
            {form.meta_tags.map((tag) => (
              <span key={tag} className="badge-primary flex items-center gap-1">
                {tag}
                <button type="button" onClick={() => removeTag(tag)}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="label">Display Order</label>
            <input
              type="number"
              value={form.display_order}
              onChange={(e) => updateForm('display_order', parseInt(e.target.value) || 0)}
              className="input"
            />
          </div>
          <div className="flex items-center gap-3 pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => updateForm('is_featured', e.target.checked)}
                className="rounded border-dark-600"
              />
              <span className="text-sm">Featured</span>
            </label>
          </div>
          <div className="flex items-center gap-3 pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => updateForm('is_active', e.target.checked)}
                className="rounded border-dark-600"
              />
              <span className="text-sm">Active</span>
            </label>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div>
          {mode === 'edit' && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="btn-danger"
            >
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              Delete
            </button>
          )}
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => router.back()} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {mode === 'create' ? 'Create Organization' : 'Save Changes'}
          </button>
        </div>
      </div>
    </form>
  );
}

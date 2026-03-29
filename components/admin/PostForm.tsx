// file: components/admin/PostForm.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { generateSlug } from '@/lib/utils/slug';
import { POST_TYPE_LABELS, POST_STATUS_LABELS } from '@/lib/types/common';
import type { PostType, PostStatus, PostPriority } from '@/lib/types/common';
import type { Post, Organization } from '@/lib/types/database';
import {
  Save, Loader2, Trash2, Plus, X, Eye, FileText, Calendar,
  DollarSign, GraduationCap, Users, Link as LinkIcon, Image,
} from 'lucide-react';

interface PostFormProps {
  post?: Post;
  mode: 'create' | 'edit';
}

type Tab = 'basic' | 'dates' | 'details' | 'fees' | 'links' | 'seo' | 'settings';

export default function PostForm({ post, mode }: PostFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('basic');
  const [organizations, setOrganizations] = useState<{ id: string; name: string; slug: string }[]>([]);

  const [form, setForm] = useState({
    organization_id: post?.organization_id || '',
    title: post?.title || '',
    slug: post?.slug || '',
    description: post?.description || '',
    short_description: post?.short_description || '',
    post_type: (post?.post_type || 'job') as PostType,
    status: (post?.status || 'draft') as PostStatus,
    priority: (post?.priority || 'normal') as PostPriority,
    total_vacancies: post?.total_vacancies || null,
    vacancy_breakdown: post?.vacancy_breakdown || [],
    qualification: post?.qualification || '',
    qualification_details: post?.qualification_details || [],
    age_limit: post?.age_limit || '',
    age_limit_details: post?.age_limit_details || [],
    salary_range: post?.salary_range || '',
    pay_level: post?.pay_level || '',
    application_fee: post?.application_fee || { general: 0, sc: 0, st: 0, ph: 0, female: 0 },
    programs_offered: post?.programs_offered || [],
    entrance_exam: post?.entrance_exam || '',
    seats_available: post?.seats_available || null,
    exam_pattern: post?.exam_pattern || '',
    exam_pattern_details: post?.exam_pattern_details || [],
    exam_date: post?.exam_date || '',
    exam_centers: post?.exam_centers || [],
    admit_card_url: post?.admit_card_url || '',
    notification_date: post?.notification_date || '',
    start_date: post?.start_date || '',
    last_date: post?.last_date || '',
    last_date_fee: post?.last_date_fee || '',
    correction_window_start: post?.correction_window_start || '',
    correction_window_end: post?.correction_window_end || '',
    result_date: post?.result_date || '',
    interview_date: post?.interview_date || '',
    counselling_dates: post?.counselling_dates || [],
    apply_link: post?.apply_link || '',
    notification_pdf: post?.notification_pdf || '',
    syllabus_pdf: post?.syllabus_pdf || '',
    admit_card_link: post?.admit_card_link || '',
    result_link: post?.result_link || '',
    answer_key_link: post?.answer_key_link || '',
    cut_off_link: post?.cut_off_link || '',
    counselling_link: post?.counselling_link || '',
    additional_links: post?.additional_links || [],
    scholarship_amount: post?.scholarship_amount || '',
    scholarship_details: post?.scholarship_details || [],
    income_limit: post?.income_limit || '',
    featured_image: post?.featured_image || '',
    gallery: post?.gallery || [],
    tags: post?.tags || [],
    search_keywords: post?.search_keywords || '',
    meta_title: post?.meta_title || '',
    meta_description: post?.meta_description || '',
    is_featured: post?.is_featured || false,
    is_pinned: post?.is_pinned || false,
    is_verified: post?.is_verified ?? true,
  });

  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    fetch('/api/organizations?limit=100')
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setOrganizations(json.data);
      });
  }, []);

  const updateForm = (field: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleTitleChange = (title: string) => {
    updateForm('title', title);
    if (mode === 'create') {
      updateForm('slug', generateSlug(title));
    }
  };

  const addTag = () => {
    if (newTag.trim() && !(form.tags as string[]).includes(newTag.trim())) {
      updateForm('tags', [...(form.tags as string[]), newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    updateForm('tags', (form.tags as string[]).filter((t) => t !== tag));
  };

  const addLink = () => {
    updateForm('additional_links', [...form.additional_links, { label: '', url: '', type: '' }]);
  };

  const updateLink = (idx: number, field: string, value: string) => {
    const updated = [...form.additional_links];
    updated[idx] = { ...updated[idx], [field]: value };
    updateForm('additional_links', updated);
  };

  const removeLink = (idx: number) => {
    updateForm('additional_links', form.additional_links.filter((_, i) => i !== idx));
  };

  const addVacancy = () => {
    updateForm('vacancy_breakdown', [...(form.vacancy_breakdown as unknown[]), { category: '', posts: 0 }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const submitData = {
        ...form,
        organization_id: form.organization_id || null,
        total_vacancies: form.total_vacancies || null,
        notification_date: form.notification_date || null,
        start_date: form.start_date || null,
        last_date: form.last_date || null,
        last_date_fee: form.last_date_fee || null,
        correction_window_start: form.correction_window_start || null,
        correction_window_end: form.correction_window_end || null,
        result_date: form.result_date || null,
        interview_date: form.interview_date || null,
        exam_date: form.exam_date || null,
      };

      const url = '/api/posts';
      const method = mode === 'create' ? 'POST' : 'PUT';
      const body = mode === 'edit' ? { id: post?.id, ...submitData } : submitData;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const json = await res.json();
      if (json.success) {
        router.push('/admin/posts');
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
    if (!confirm('Delete this post permanently?')) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/posts?id=${post?.id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        router.push('/admin/posts');
        router.refresh();
      } else {
        alert(`Error: ${json.error}`);
      }
    } catch (err) {
      alert(`Error: ${(err as Error).message}`);
    }
    setDeleting(false);
  };

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: 'basic', label: 'Basic', icon: FileText },
    { key: 'dates', label: 'Dates', icon: Calendar },
    { key: 'details', label: 'Details', icon: GraduationCap },
    { key: 'fees', label: 'Fees & Vacancy', icon: DollarSign },
    { key: 'links', label: 'Links & Files', icon: LinkIcon },
    { key: 'seo', label: 'SEO & Media', icon: Image },
    { key: 'settings', label: 'Settings', icon: Users },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? 'bg-primary-500/10 text-primary-400'
                  : 'text-dark-400 hover:bg-dark-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* BASIC TAB */}
      {activeTab === 'basic' && (
        <div className="card space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="label">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="input"
                required
                placeholder="e.g., JKSSB Junior Assistant Recruitment 2026"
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
              <label className="label">Organization</label>
              <select
                value={form.organization_id}
                onChange={(e) => updateForm('organization_id', e.target.value)}
                className="input"
              >
                <option value="">Select organization</option>
                {organizations.map((org) => (
                  <option key={org.id} value={org.id}>{org.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Post Type *</label>
              <select
                value={form.post_type}
                onChange={(e) => updateForm('post_type', e.target.value)}
                className="input"
              >
                {Object.entries(POST_TYPE_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Status</label>
              <select
                value={form.status}
                onChange={(e) => updateForm('status', e.target.value)}
                className="input"
              >
                {Object.entries(POST_STATUS_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => updateForm('priority', e.target.value)}
                className="input"
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="normal">Normal</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Short Description</label>
            <textarea
              value={form.short_description}
              onChange={(e) => updateForm('short_description', e.target.value)}
              className="input"
              rows={2}
              placeholder="Brief one-liner for cards and listings"
            />
          </div>
          <div>
            <label className="label">Full Description (HTML supported)</label>
            <textarea
              value={form.description}
              onChange={(e) => updateForm('description', e.target.value)}
              className="input min-h-[200px] font-mono text-xs"
              rows={8}
              placeholder="Full post details... supports HTML"
            />
          </div>
        </div>
      )}

      {/* DATES TAB */}
      {activeTab === 'dates' && (
        <div className="card space-y-4">
          <h2 className="font-semibold">Important Dates</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="label">Notification Date</label>
              <input type="date" value={form.notification_date} onChange={(e) => updateForm('notification_date', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Start Date (Application Opens)</label>
              <input type="date" value={form.start_date} onChange={(e) => updateForm('start_date', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Last Date to Apply</label>
              <input type="date" value={form.last_date} onChange={(e) => updateForm('last_date', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Last Date (Fee Payment)</label>
              <input type="date" value={form.last_date_fee} onChange={(e) => updateForm('last_date_fee', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Correction Window Start</label>
              <input type="date" value={form.correction_window_start} onChange={(e) => updateForm('correction_window_start', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Correction Window End</label>
              <input type="date" value={form.correction_window_end} onChange={(e) => updateForm('correction_window_end', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Exam Date</label>
              <input type="date" value={form.exam_date} onChange={(e) => updateForm('exam_date', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Result Date</label>
              <input type="date" value={form.result_date} onChange={(e) => updateForm('result_date', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Interview Date</label>
              <input type="date" value={form.interview_date} onChange={(e) => updateForm('interview_date', e.target.value)} className="input" />
            </div>
          </div>
        </div>
      )}

      {/* DETAILS TAB */}
      {activeTab === 'details' && (
        <div className="card space-y-4">
          <h2 className="font-semibold">Post Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Qualification</label>
              <input type="text" value={form.qualification} onChange={(e) => updateForm('qualification', e.target.value)} className="input" placeholder="e.g., Graduation from recognized university" />
            </div>
            <div>
              <label className="label">Age Limit</label>
              <input type="text" value={form.age_limit} onChange={(e) => updateForm('age_limit', e.target.value)} className="input" placeholder="e.g., 18-40 years" />
            </div>
            <div>
              <label className="label">Salary Range</label>
              <input type="text" value={form.salary_range} onChange={(e) => updateForm('salary_range', e.target.value)} className="input" placeholder="e.g., ₹25,500 - ₹81,100" />
            </div>
            <div>
              <label className="label">Pay Level</label>
              <input type="text" value={form.pay_level} onChange={(e) => updateForm('pay_level', e.target.value)} className="input" placeholder="e.g., Level 4" />
            </div>
            <div>
              <label className="label">Entrance Exam</label>
              <input type="text" value={form.entrance_exam} onChange={(e) => updateForm('entrance_exam', e.target.value)} className="input" placeholder="e.g., JEE Main 2026" />
            </div>
            <div>
              <label className="label">Exam Pattern</label>
              <input type="text" value={form.exam_pattern} onChange={(e) => updateForm('exam_pattern', e.target.value)} className="input" placeholder="e.g., MCQ based, 120 questions, 2 hours" />
            </div>
          </div>
          <div>
            <label className="label">Scholarship Amount</label>
            <input type="text" value={form.scholarship_amount} onChange={(e) => updateForm('scholarship_amount', e.target.value)} className="input" placeholder="e.g., ₹10,000/year" />
          </div>
          <div>
            <label className="label">Income Limit</label>
            <input type="text" value={form.income_limit} onChange={(e) => updateForm('income_limit', e.target.value)} className="input" placeholder="e.g., ₹8,00,000/year" />
          </div>
        </div>
      )}

      {/* FEES & VACANCY TAB */}
      {activeTab === 'fees' && (
        <div className="space-y-4">
          <div className="card space-y-4">
            <h2 className="font-semibold">Application Fee</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['general', 'sc', 'st', 'ph', 'female', 'exServicemen'].map((cat) => (
                <div key={cat}>
                  <label className="label capitalize">{cat === 'ph' ? 'PH/PwD' : cat}</label>
                  <input
                    type="number"
                    value={(form.application_fee as Record<string, number>)?.[cat] || ''}
                    onChange={(e) => updateForm('application_fee', {
                      ...form.application_fee,
                      [cat]: parseInt(e.target.value) || 0,
                    })}
                    className="input"
                    placeholder="₹"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Vacancy Breakdown</h2>
              <button type="button" onClick={addVacancy} className="btn-ghost text-xs">
                <Plus className="h-3 w-3" /> Add Category
              </button>
            </div>
            <div>
              <label className="label">Total Vacancies</label>
              <input
                type="number"
                value={form.total_vacancies || ''}
                onChange={(e) => updateForm('total_vacancies', parseInt(e.target.value) || null)}
                className="input w-48"
              />
            </div>
            {(form.vacancy_breakdown as { category: string; posts: number; department?: string }[]).map((v, i) => (
              <div key={i} className="flex gap-2">
                <input
                  type="text"
                  value={v.category}
                  onChange={(e) => {
                    const updated = [...form.vacancy_breakdown as { category: string; posts: number }[]];
                    updated[i] = { ...updated[i], category: e.target.value };
                    updateForm('vacancy_breakdown', updated);
                  }}
                  className="input flex-1"
                  placeholder="Category (OM, SC, ST...)"
                />
                <input
                  type="number"
                  value={v.posts}
                  onChange={(e) => {
                    const updated = [...form.vacancy_breakdown as { category: string; posts: number }[]];
                    updated[i] = { ...updated[i], posts: parseInt(e.target.value) || 0 };
                    updateForm('vacancy_breakdown', updated);
                  }}
                  className="input w-24"
                  placeholder="Posts"
                />
                <button type="button" onClick={() => {
                  updateForm('vacancy_breakdown', (form.vacancy_breakdown as unknown[]).filter((_, idx) => idx !== i));
                }} className="btn-ghost text-red-400">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LINKS TAB */}
      {activeTab === 'links' && (
        <div className="card space-y-4">
          <h2 className="font-semibold">Important Links</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Apply Online Link</label>
              <input type="url" value={form.apply_link} onChange={(e) => updateForm('apply_link', e.target.value)} className="input" placeholder="https://..." />
            </div>
            <div>
              <label className="label">Notification PDF</label>
              <input type="text" value={form.notification_pdf} onChange={(e) => updateForm('notification_pdf', e.target.value)} className="input" placeholder="URL or upload path" />
            </div>
            <div>
              <label className="label">Syllabus PDF</label>
              <input type="text" value={form.syllabus_pdf} onChange={(e) => updateForm('syllabus_pdf', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Admit Card Link</label>
              <input type="url" value={form.admit_card_link} onChange={(e) => updateForm('admit_card_link', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Result Link</label>
              <input type="url" value={form.result_link} onChange={(e) => updateForm('result_link', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Answer Key Link</label>
              <input type="url" value={form.answer_key_link} onChange={(e) => updateForm('answer_key_link', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Cut Off Link</label>
              <input type="url" value={form.cut_off_link} onChange={(e) => updateForm('cut_off_link', e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Counselling Link</label>
              <input type="url" value={form.counselling_link} onChange={(e) => updateForm('counselling_link', e.target.value)} className="input" />
            </div>
          </div>

          <div className="border-t border-dark-700 pt-4">
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">Additional Links</label>
              <button type="button" onClick={addLink} className="btn-ghost text-xs">
                <Plus className="h-3 w-3" /> Add Link
              </button>
            </div>
            {form.additional_links.map((link, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateLink(i, 'label', e.target.value)}
                  className="input flex-1"
                  placeholder="Label"
                />
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) => updateLink(i, 'url', e.target.value)}
                  className="input flex-1"
                  placeholder="URL"
                />
                <button type="button" onClick={() => removeLink(i)} className="btn-ghost text-red-400">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SEO & MEDIA TAB */}
      {activeTab === 'seo' && (
        <div className="space-y-4">
          <div className="card space-y-4">
            <h2 className="font-semibold">Featured Image</h2>
            <div>
              <label className="label">Image URL</label>
              <input type="text" value={form.featured_image} onChange={(e) => updateForm('featured_image', e.target.value)} className="input" placeholder="Upload or paste URL" />
            </div>
          </div>
          <div className="card space-y-4">
            <h2 className="font-semibold">SEO</h2>
            <div>
              <label className="label">Meta Title</label>
              <input type="text" value={form.meta_title} onChange={(e) => updateForm('meta_title', e.target.value)} className="input" placeholder="Custom page title for search engines" />
            </div>
            <div>
              <label className="label">Meta Description</label>
              <textarea value={form.meta_description} onChange={(e) => updateForm('meta_description', e.target.value)} className="input" rows={2} placeholder="Custom description for search engines (max 160 chars)" />
            </div>
            <div>
              <label className="label">Search Keywords</label>
              <input type="text" value={form.search_keywords} onChange={(e) => updateForm('search_keywords', e.target.value)} className="input" placeholder="Comma-separated keywords for internal search" />
            </div>
          </div>
          <div className="card space-y-4">
            <h2 className="font-semibold">Tags</h2>
            <div className="flex gap-2">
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
              {(form.tags as string[]).map((tag) => (
                <span key={tag} className="badge-primary flex items-center gap-1">
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)}><X className="h-3 w-3" /></button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS TAB */}
      {activeTab === 'settings' && (
        <div className="card space-y-4">
          <h2 className="font-semibold">Post Settings</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => updateForm('is_featured', e.target.checked)} className="rounded border-dark-600" />
              <div>
                <span className="text-sm font-medium">Featured Post</span>
                <p className="text-xs text-dark-400">Show prominently on home page</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.is_pinned} onChange={(e) => updateForm('is_pinned', e.target.checked)} className="rounded border-dark-600" />
              <div>
                <span className="text-sm font-medium">Pinned Post</span>
                <p className="text-xs text-dark-400">Always appears at the top of listings</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.is_verified} onChange={(e) => updateForm('is_verified', e.target.checked)} className="rounded border-dark-600" />
              <div>
                <span className="text-sm font-medium">Verified</span>
                <p className="text-xs text-dark-400">Show verified badge on the post</p>
              </div>
            </label>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between sticky bottom-0 bg-dark-950 py-4 border-t border-dark-800 -mx-4 px-4 lg:-mx-6 lg:px-6">
        <div className="flex gap-2">
          {mode === 'edit' && (
            <button type="button" onClick={handleDelete} disabled={deleting} className="btn-danger">
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              Delete
            </button>
          )}
          {mode === 'edit' && post?.slug && (
            <a href={`/jobs/${post.slug}`} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Eye className="h-4 w-4" /> Preview
            </a>
          )}
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => router.back()} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {mode === 'create' ? 'Create Post' : 'Save Changes'}
          </button>
        </div>
      </div>
    </form>
  );
}

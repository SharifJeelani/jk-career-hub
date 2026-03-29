// file: app/admin/settings/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Settings, Save, Loader2, RefreshCw } from 'lucide-react';

interface Setting {
  id: string;
  key: string;
  value: unknown;
  category: string | null;
  description: string | null;
  updated_at: string;
}

const CATEGORIES = ['general', 'contact', 'social', 'seo', 'theme', 'features', 'home', 'monetization', 'notifications'];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [activeCategory, setActiveCategory] = useState('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    const res = await fetch('/api/settings');
    const json = await res.json();
    if (json.success) {
      setSettings(json.data);
      const vals: Record<string, string> = {};
      json.data.forEach((s: Setting) => {
        vals[s.key] = typeof s.value === 'string' ? s.value : JSON.stringify(s.value, null, 2);
      });
      setEditValues(vals);
    }
    setLoading(false);
  };

  const handleSave = async (key: string) => {
    setSaving(key);
    try {
      let value: unknown;
      try {
        value = JSON.parse(editValues[key]);
      } catch {
        value = editValues[key];
      }

      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value }),
      });
      const json = await res.json();
      if (!json.success) {
        alert(`Error: ${json.error}`);
      }
    } catch (err) {
      alert(`Error: ${(err as Error).message}`);
    }
    setSaving(null);
  };

  const filteredSettings = settings.filter((s) => s.category === activeCategory);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Settings className="h-6 w-6" /> App Settings
          </h1>
          <p className="text-dark-400 text-sm">Manage all platform settings from here</p>
        </div>
        <button onClick={fetchSettings} className="btn-secondary">
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-primary-500/10 text-primary-400'
                : 'text-dark-400 hover:bg-dark-800'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Settings List */}
      <div className="space-y-4">
        {filteredSettings.map((setting) => {
          const isJson = typeof setting.value === 'object';
          return (
            <div key={setting.key} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm">{setting.key}</h3>
                    <span className="badge-info text-xs">{setting.category}</span>
                  </div>
                  {setting.description && (
                    <p className="text-xs text-dark-400 mb-3">{setting.description}</p>
                  )}
                  {isJson ? (
                    <textarea
                      value={editValues[setting.key] || ''}
                      onChange={(e) => setEditValues((prev) => ({ ...prev, [setting.key]: e.target.value }))}
                      className="input font-mono text-xs min-h-[120px] resize-y"
                      rows={6}
                    />
                  ) : (
                    <input
                      type="text"
                      value={editValues[setting.key] || ''}
                      onChange={(e) => setEditValues((prev) => ({ ...prev, [setting.key]: e.target.value }))}
                      className="input"
                    />
                  )}
                </div>
                <button
                  onClick={() => handleSave(setting.key)}
                  disabled={saving === setting.key}
                  className="btn-primary mt-6 flex-shrink-0"
                >
                  {saving === setting.key ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save
                </button>
              </div>
            </div>
          );
        })}
        {filteredSettings.length === 0 && (
          <p className="text-dark-400 text-sm">No settings in this category.</p>
        )}
      </div>
    </div>
  );
}

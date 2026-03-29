// file: components/public/SaveButton.tsx
'use client';
import { useState } from 'react';
import { Bookmark } from 'lucide-react';

export default function SaveButton({ postId, initialSaved = false, onToggle }: { postId: string; initialSaved?: boolean; onToggle?: (saved: boolean) => void }) {
  const [saved, setSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/user/save-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ post_id: postId }),
      });
      const data = await res.json();
      if (data.success) {
        setSaved(data.saved);
        onToggle?.(data.saved);
      }
    } catch {}
    setLoading(false);
  };

  return (
    <button onClick={toggle} disabled={loading} className={`p-2 rounded-lg transition-colors ${saved ? 'text-primary-400 bg-primary-500/20' : 'text-dark-400 hover:text-primary-400 hover:bg-dark-700'}`} title={saved ? 'Unsave' : 'Save'}>
      <Bookmark className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} />
    </button>
  );
}

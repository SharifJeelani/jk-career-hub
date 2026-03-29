// file: lib/hooks/useBookmarks.ts
'use client';
import { useState, useCallback } from 'react';
import { createBrowserClient } from '@supabase/ssr';

export function useBookmarks(userId?: string) {
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const loadSaved = useCallback(async () => {
    if (!userId) return;
    const { data } = await supabase.from('saved_posts').select('post_id').eq('user_id', userId);
    if (data) setSavedIds(new Set(data.map(d => d.post_id)));
  }, [userId]);

  const toggleSave = async (postId: string) => {
    if (!userId) return false;
    setLoading(true);
    const isSaved = savedIds.has(postId);
    if (isSaved) {
      await supabase.from('saved_posts').delete().eq('user_id', userId).eq('post_id', postId);
      setSavedIds(prev => { const next = new Set(prev); next.delete(postId); return next; });
    } else {
      await supabase.from('saved_posts').insert({ user_id: userId, post_id: postId });
      setSavedIds(prev => new Set(prev).add(postId));
    }
    setLoading(false);
    return !isSaved;
  };

  const isSaved = (postId: string) => savedIds.has(postId);

  return { savedIds, isSaved, toggleSave, loadSaved, loading };
}

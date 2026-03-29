// file: lib/hooks/useSearch.ts
'use client';
import { useState, useCallback } from 'react';
import { debounce } from '@/lib/utils/helpers';

export function useSearch() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  const search = useCallback(
    debounce(async (q: string) => {
      if (!q || q.length < 2) { setResults([]); setLoading(false); return; }
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        setResults(data.data || []);
      } catch { setResults([]); }
      setLoading(false);
    }, 300),
    []
  );

  const handleSearch = (q: string) => {
    setQuery(q);
    setLoading(true);
    search(q);
  };

  return { results, loading, query, search: handleSearch, setQuery };
}

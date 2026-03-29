// file: app/(public)/search/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, ChevronRight } from 'lucide-react';
import { POST_TYPE_LABELS } from '@/lib/types/common';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [typeFilter, setTypeFilter] = useState('');

  const search = async (q: string) => {
    if (!q || q.length < 2) { setResults([]); return; }
    setLoading(true);
    const url = typeFilter ? `/api/search?q=${encodeURIComponent(q)}&type=${typeFilter}` : `/api/search?q=${encodeURIComponent(q)}`;
    const res = await fetch(url);
    const data = await res.json();
    setResults(data.data || []);
    setLoading(false);
  };

  useEffect(() => { if (initialQ) search(initialQ); }, []);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); search(query); };

  const getTypeUrl = (type: string, slug: string) => {
    const map: Record<string, string> = { job: '/jobs', admission: '/admissions', entrance_exam: '/entrance-exams', scholarship: '/scholarships', internship: '/jobs', walkin: '/jobs' };
    return `${map[type] || '/jobs'}/${slug}`;
  };

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">Search</span>
      </nav>
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark-400" />
            <input className="input pl-10" placeholder="Search jobs, admissions, exams..." value={query} onChange={e => setQuery(e.target.value)} autoFocus />
          </div>
          <select className="input w-auto" value={typeFilter} onChange={e => { setTypeFilter(e.target.value); if (query) search(query); }}>
            <option value="">All Types</option>
            {Object.entries(POST_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button type="submit" className="btn-primary">Search</button>
        </form>
        {loading && <div className="text-center text-dark-400 py-8">Searching...</div>}
        {!loading && results.length > 0 && (
          <div className="space-y-3">
            <p className="text-sm text-dark-400">{results.length} results found</p>
            {results.map((r: any) => (
              <Link key={r.id} href={getTypeUrl(r.post_type, r.slug)} className="card block hover:border-dark-600 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="badge-info text-xs">{POST_TYPE_LABELS[r.post_type as keyof typeof POST_TYPE_LABELS] || r.post_type}</span>
                    <h2 className="font-semibold mt-1">{r.title}</h2>
                    <p className="text-sm text-dark-400 mt-1">{r.organization_name}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        {!loading && query && results.length === 0 && <div className="text-center text-dark-400 py-12">No results found for &ldquo;{query}&rdquo;</div>}
      </div>
    </div>
  );
}

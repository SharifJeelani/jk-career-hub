// file: components/ui/SearchBar.tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onSearch?: (q: string) => void;
  navigateOnSubmit?: boolean;
}

export default function SearchBar({ placeholder = 'Search...', className = '', onSearch, navigateOnSubmit = true }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (onSearch) onSearch(query.trim());
    if (navigateOnSubmit) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark-400" />
      <input type="text" className="input pl-10 pr-4" placeholder={placeholder} value={query} onChange={e => setQuery(e.target.value)} />
    </form>
  );
}

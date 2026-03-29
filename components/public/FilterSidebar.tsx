// file: components/public/FilterSidebar.tsx
'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Filter, X, ChevronDown } from 'lucide-react';
import { POST_TYPE_LABELS, POST_STATUS_LABELS } from '@/lib/types/common';

interface FilterSidebarProps {
  organizations: { id: string; name: string; slug: string }[];
  postType?: string;
  showTypeFilter?: boolean;
}

export default function FilterSidebar({ organizations, postType, showTypeFilter }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentOrg = searchParams.get('org') || '';
  const currentStatus = searchParams.get('status') || '';
  const currentType = searchParams.get('type') || postType || '';
  const currentSort = searchParams.get('sort') || 'latest';

  const applyFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete('page');
    router.push(`?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push(window.location.pathname);
  };

  const hasFilters = currentOrg || currentStatus || (showTypeFilter && currentType);

  const content = (
    <div className="space-y-5">
      {hasFilters && (
        <button onClick={clearFilters} className="btn-ghost text-xs w-full justify-center text-red-400">
          <X className="h-3 w-3" /> Clear all filters
        </button>
      )}

      {showTypeFilter && (
        <div>
          <label className="label text-xs">Post Type</label>
          <select
            value={currentType}
            onChange={(e) => applyFilter('type', e.target.value)}
            className="input text-sm"
          >
            <option value="">All Types</option>
            {Object.entries(POST_TYPE_LABELS).map(([val, label]) => (
              <option key={val} value={val}>{label}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="label text-xs">Organization</label>
        <select
          value={currentOrg}
          onChange={(e) => applyFilter('org', e.target.value)}
          className="input text-sm"
        >
          <option value="">All Organizations</option>
          {organizations.map((org) => (
            <option key={org.id} value={org.id}>{org.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label text-xs">Status</label>
        <select
          value={currentStatus}
          onChange={(e) => applyFilter('status', e.target.value)}
          className="input text-sm"
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="closing_soon">Closing Soon</option>
          <option value="upcoming">Upcoming</option>
          <option value="closed">Closed</option>
          <option value="result_out">Result Out</option>
        </select>
      </div>

      <div>
        <label className="label text-xs">Sort By</label>
        <select
          value={currentSort}
          onChange={(e) => applyFilter('sort', e.target.value)}
          className="input text-sm"
        >
          <option value="latest">Latest First</option>
          <option value="deadline">Deadline (Nearest)</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden btn-secondary w-full mb-4"
      >
        <Filter className="h-4 w-4" /> Filters
        {hasFilters && <span className="ml-1 h-2 w-2 rounded-full bg-primary-500" />}
      </button>

      {/* Mobile Filter Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-dark-900 border-l border-dark-700 p-4 overflow-y-auto animate-slide-down">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Filters</h3>
              <button onClick={() => setMobileOpen(false)} className="p-1 hover:bg-dark-800 rounded">
                <X className="h-5 w-5" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block card sticky top-20">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Filter className="h-4 w-4" /> Filters
        </h3>
        {content}
      </div>
    </>
  );
}

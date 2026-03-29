// file: lib/hooks/useSettings.ts
'use client';

import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useSettings() {
  const { data, error, isLoading } = useSWR('/api/settings', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  });

  const settings: Record<string, unknown> = {};
  if (data?.success && data.data) {
    data.data.forEach((s: { key: string; value: unknown }) => {
      settings[s.key] = s.value;
    });
  }

  return {
    settings,
    isLoading,
    error,
    getSetting: (key: string, fallback?: unknown) => settings[key] ?? fallback,
  };
}

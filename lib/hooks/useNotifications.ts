// file: lib/hooks/useNotifications.ts
'use client';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function useNotifications(limit = 10) {
  const { data, error, isLoading, mutate } = useSWR(`/api/notifications?limit=${limit}`, fetcher, { refreshInterval: 30000 });

  return {
    notifications: data?.data || [],
    count: data?.count || 0,
    isLoading,
    isError: !!error,
    refresh: mutate,
  };
}

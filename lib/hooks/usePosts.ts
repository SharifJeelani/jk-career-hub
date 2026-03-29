// file: lib/hooks/usePosts.ts
'use client';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function usePosts(params?: { type?: string; status?: string; limit?: number; offset?: number; org_id?: string }) {
  const searchParams = new URLSearchParams();
  if (params?.type) searchParams.set('type', params.type);
  if (params?.status) searchParams.set('status', params.status);
  if (params?.limit) searchParams.set('limit', params.limit.toString());
  if (params?.offset) searchParams.set('offset', params.offset.toString());
  if (params?.org_id) searchParams.set('org_id', params.org_id);
  const qs = searchParams.toString();

  const { data, error, isLoading, mutate } = useSWR(`/api/posts${qs ? `?${qs}` : ''}`, fetcher);

  return {
    posts: data?.data || [],
    count: data?.count || 0,
    isLoading,
    isError: !!error,
    mutate,
  };
}

export function usePost(id: string) {
  const { data, error, isLoading } = useSWR(id ? `/api/posts?id=${id}` : null, fetcher);
  return { post: data?.data, isLoading, isError: !!error };
}

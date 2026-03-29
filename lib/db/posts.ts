// file: lib/db/posts.ts
import { createAdminClient } from '@/lib/supabase/admin';
import type { Post } from '@/lib/types/database';

export async function getPosts(params?: {
  type?: string;
  status?: string;
  orgId?: string;
  featured?: boolean;
  pinned?: boolean;
  search?: string;
  tags?: string[];
  limit?: number;
  offset?: number;
  orderBy?: string;
  orderDir?: 'asc' | 'desc';
}) {
  const supabase = createAdminClient();
  let query = supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug, logo_url)', { count: 'exact' });

  if (params?.type) query = query.eq('post_type', params.type);
  if (params?.status) query = query.eq('status', params.status);
  if (params?.orgId) query = query.eq('organization_id', params.orgId);
  if (params?.featured) query = query.eq('is_featured', true);
  if (params?.pinned) query = query.eq('is_pinned', true);
  if (params?.search) query = query.ilike('title', `%${params.search}%`);
  if (params?.tags?.length) query = query.overlaps('tags', params.tags);

  const orderBy = params?.orderBy || 'created_at';
  const orderDir = params?.orderDir === 'asc' ? true : false;
  query = query.order(orderBy, { ascending: orderDir });

  const limit = params?.limit || 20;
  const offset = params?.offset || 0;
  query = query.range(offset, offset + limit - 1);

  const { data, error, count } = await query;
  if (error) throw error;
  return { data: data as Post[], count: count || 0 };
}

export async function getPostById(id: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('posts')
    .select('*, organization:organizations(id, name, slug, logo_url)')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data as Post;
}

export async function getPostBySlug(slug: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('posts')
    .select('*, organization:organizations(*)')
    .eq('slug', slug)
    .neq('status', 'draft')
    .single();
  if (error) return null;
  return data as Post;
}

export async function createPost(post: Partial<Post>) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('posts')
    .insert({
      ...post,
      published_at: post.status === 'active' ? new Date().toISOString() : null,
    })
    .select()
    .single();
  if (error) throw error;
  return data as Post;
}

export async function updatePost(id: string, post: Partial<Post>) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('posts')
    .update(post)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data as Post;
}

export async function deletePost(id: string) {
  const supabase = createAdminClient();
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) throw error;
}

export async function getRelatedPosts(postId: string, orgId: string | null, postType: string, limit = 4) {
  const supabase = createAdminClient();
  let query = supabase
    .from('posts')
    .select('id, title, slug, post_type, status, last_date, featured_image, organization:organizations(name, slug)')
    .neq('id', postId)
    .neq('status', 'draft')
    .limit(limit);

  if (orgId) {
    query = query.eq('organization_id', orgId);
  } else {
    query = query.eq('post_type', postType);
  }

  query = query.order('created_at', { ascending: false });
  const { data } = await query;
  return data || [];
}

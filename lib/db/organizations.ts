// file: lib/db/organizations.ts
import { createAdminClient } from '@/lib/supabase/admin';
import type { Organization } from '@/lib/types/database';

export async function getOrganizations(params?: {
  type?: string;
  featured?: boolean;
  active?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
}) {
  const supabase = createAdminClient();
  let query = supabase.from('organizations').select('*', { count: 'exact' });

  if (params?.type) query = query.eq('type', params.type);
  if (params?.featured !== undefined) query = query.eq('is_featured', params.featured);
  if (params?.active !== undefined) query = query.eq('is_active', params.active);
  if (params?.search) query = query.ilike('name', `%${params.search}%`);

  query = query.order('display_order', { ascending: true });

  if (params?.limit) query = query.limit(params.limit);
  if (params?.offset) query = query.range(params.offset, params.offset + (params.limit || 20) - 1);

  const { data, error, count } = await query;
  if (error) throw error;
  return { data: data as Organization[], count: count || 0 };
}

export async function getOrganizationById(id: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('organizations')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data as Organization;
}

export async function getOrganizationBySlug(slug: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('organizations')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();
  if (error) return null;
  return data as Organization;
}

export async function createOrganization(org: Partial<Organization>) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('organizations')
    .insert(org)
    .select()
    .single();
  if (error) throw error;
  return data as Organization;
}

export async function updateOrganization(id: string, org: Partial<Organization>) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('organizations')
    .update(org)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data as Organization;
}

export async function deleteOrganization(id: string) {
  const supabase = createAdminClient();
  const { error } = await supabase.from('organizations').delete().eq('id', id);
  if (error) throw error;
}

export async function getOrganizationOptions() {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from('organizations')
    .select('id, name, slug')
    .eq('is_active', true)
    .order('name');
  return data || [];
}

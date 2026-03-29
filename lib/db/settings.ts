// file: lib/db/settings.ts
import { createAdminClient } from '@/lib/supabase/admin';
import type { AppSetting } from '@/lib/types/database';

export async function getAllSettings(): Promise<Record<string, unknown>> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('app_settings')
    .select('key, value');

  if (error) throw error;

  const settings: Record<string, unknown> = {};
  data?.forEach((s: { key: string; value: unknown }) => {
    settings[s.key] = s.value;
  });
  return settings;
}

export async function getSetting(key: string): Promise<unknown | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('app_settings')
    .select('value')
    .eq('key', key)
    .single();

  if (error) return null;
  return data?.value;
}

export async function getSettingsByCategory(category: string): Promise<AppSetting[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('app_settings')
    .select('*')
    .eq('category', category)
    .order('key');

  if (error) throw error;
  return data || [];
}

export async function updateSetting(key: string, value: unknown): Promise<void> {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('app_settings')
    .update({ value, updated_at: new Date().toISOString() })
    .eq('key', key);

  if (error) throw error;
}

export async function upsertSetting(key: string, value: unknown, category?: string, description?: string): Promise<void> {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('app_settings')
    .upsert({
      key,
      value,
      category: category || 'general',
      description: description || '',
      updated_at: new Date().toISOString(),
    }, { onConflict: 'key' });

  if (error) throw error;
}

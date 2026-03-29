// file: app/admin/organizations/[id]/edit/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import OrgForm from '@/components/admin/OrgForm';

export default async function EditOrganizationPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createServerSupabaseClient();
  const { data: org } = await supabase
    .from('organizations')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!org) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Edit Organization: {org.name}</h1>
      <OrgForm organization={org} mode="edit" />
    </div>
  );
}

// file: app/admin/organizations/new/page.tsx
import OrgForm from '@/components/admin/OrgForm';

export default function NewOrganizationPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Add Organization</h1>
      <OrgForm mode="create" />
    </div>
  );
}

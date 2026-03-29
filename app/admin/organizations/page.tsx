// file: app/admin/organizations/page.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus, Building2, ExternalLink, Star } from 'lucide-react';
import { ORG_TYPE_LABELS } from '@/lib/types/common';
import type { OrgType } from '@/lib/types/common';

export default async function AdminOrganizationsPage() {
  const supabase = createServerSupabaseClient();
  const { data: orgs } = await supabase
    .from('organizations')
    .select('*')
    .order('display_order', { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Building2 className="h-6 w-6" /> Organizations
          </h1>
          <p className="text-dark-400 text-sm">{orgs?.length || 0} organizations</p>
        </div>
        <Link href="/admin/organizations/new" className="btn-primary">
          <Plus className="h-4 w-4" /> Add Organization
        </Link>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700">
                <th className="text-left py-3 px-4 font-medium text-dark-400">Organization</th>
                <th className="text-left py-3 px-4 font-medium text-dark-400">Type</th>
                <th className="text-left py-3 px-4 font-medium text-dark-400">Website</th>
                <th className="text-center py-3 px-4 font-medium text-dark-400">Featured</th>
                <th className="text-center py-3 px-4 font-medium text-dark-400">Status</th>
                <th className="text-right py-3 px-4 font-medium text-dark-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orgs?.map((org) => (
                <tr key={org.id} className="border-b border-dark-800 hover:bg-dark-800/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {org.logo_url ? (
                        <img src={org.logo_url} alt="" className="h-8 w-8 rounded-lg object-contain bg-white p-0.5" />
                      ) : (
                        <div className="h-8 w-8 rounded-lg bg-primary-500/10 flex items-center justify-center text-xs font-bold text-primary-400">
                          {org.name.slice(0, 2)}
                        </div>
                      )}
                      <div>
                        <p className="font-medium">{org.name}</p>
                        <p className="text-xs text-dark-400">/{org.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="badge-info">{ORG_TYPE_LABELS[org.type as OrgType] || org.type}</span>
                  </td>
                  <td className="py-3 px-4">
                    {org.website && (
                      <a href={org.website} target="_blank" rel="noopener noreferrer" className="link text-xs flex items-center gap-1">
                        Visit <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {org.is_featured && <Star className="h-4 w-4 text-yellow-400 mx-auto fill-yellow-400" />}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={org.is_active ? 'badge-success' : 'badge-danger'}>
                      {org.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link href={`/admin/organizations/${org.id}/edit`} className="btn-ghost text-xs">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
              {(!orgs || orgs.length === 0) && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-dark-400">
                    No organizations yet. Add your first one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

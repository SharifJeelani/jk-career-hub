// file: app/(public)/organizations/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { ORG_TYPE_LABELS } from '@/lib/types/common';
import type { OrgType } from '@/lib/types/common';
import { generateMetadata as genMeta } from '@/lib/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = genMeta({ title: 'Organizations', url: '/organizations' });
export const revalidate = 300;

export default async function OrganizationsPage() {
  const supabase = createAdminClient();
  const { data: orgs } = await supabase
    .from('organizations')
    .select('*')
    .eq('is_active', true)
    .order('display_order');

  const grouped: Record<string, typeof orgs> = {};
  orgs?.forEach((org) => {
    const type = ORG_TYPE_LABELS[org.type as OrgType] || org.type;
    if (!grouped[type]) grouped[type] = [];
    grouped[type]!.push(org);
  });

  return (
    <div className="container-main py-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="h-6 w-6 text-secondary-400" /> Organizations
        </h1>
        <p className="text-dark-400 text-sm mt-1">Browse all organizations on JK Career Hub</p>
      </div>

      {Object.entries(grouped).map(([type, orgs]) => (
        <section key={type}>
          <h2 className="text-lg font-semibold mb-3">{type}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {orgs?.map((org) => (
              <Link
                key={org.id}
                href={`/organizations/${org.slug}`}
                className="card flex flex-col items-center text-center p-3 hover:border-primary-500/30 group"
              >
                {org.logo_url ? (
                  <img src={org.logo_url} alt={org.name} className="h-12 w-12 rounded-lg object-contain bg-white p-1 mb-2" loading="lazy" />
                ) : (
                  <div className="h-12 w-12 rounded-lg bg-primary-500/10 flex items-center justify-center mb-2">
                    <Building2 className="h-6 w-6 text-primary-400" />
                  </div>
                )}
                <span className="text-xs font-medium group-hover:text-primary-400 line-clamp-2">{org.name}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

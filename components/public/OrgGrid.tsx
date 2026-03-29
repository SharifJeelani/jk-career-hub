'use client';

import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { useState } from 'react';
import type { Organization } from '@/lib/types/database';

interface OrgGridProps {
  title: string;
  organizations: Partial<Organization>[];
}

function OrgLogo({ org }: { org: Partial<Organization> }) {
  const [imgErr, setImgErr] = useState(false);
  const initials = (org.name || '?').slice(0, 2).toUpperCase();

  if (org.logo_url && !imgErr) {
    return (
      <img
        src={org.logo_url}
        alt={org.name || ''}
        className="h-10 w-10 object-contain"
        onError={() => setImgErr(true)}
      />
    );
  }

  return (
    <span className="text-base font-extrabold text-gradient leading-none">{initials}</span>
  );
}

export default function OrgGrid({ title, organizations }: OrgGridProps) {
  if (!organizations.length) return null;

  return (
    <div>
      <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
        <div className="h-7 w-7 rounded-lg bg-primary-500/10 flex items-center justify-center">
          <Building2 className="h-4 w-4 text-primary-400" />
        </div>
        {title}
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {organizations.map((org) => (
          <Link
            key={org.id}
            href={`/organizations/${org.slug}`}
            className="group perspective"
          >
            <div className="flex flex-col items-center gap-2 p-3 rounded-2xl border border-dark-700/40 bg-dark-900/60 hover:border-primary-500/30 transition-all duration-300 text-center card-3d glass-3d">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center overflow-hidden ring-1 ring-white/5 group-hover:ring-primary-500/20 transition-all icon-3d">
                <OrgLogo org={org} />
              </div>
              <span className="text-[10px] font-semibold text-dark-500 group-hover:text-dark-200 transition-colors leading-tight line-clamp-2">
                {org.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// file: app/(public)/services/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import Link from 'next/link';
import { ChevronRight, Check } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/formatters';

export const metadata = { title: 'Services - JK Career Hub', description: 'Coaching and career guidance services for J&K aspirants.' };

export default async function ServicesPage() {
  const supabase = createAdminClient();
  const { data: services } = await supabase.from('coaching_services').select('*').eq('is_active', true).order('display_order');

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">Services</span>
      </nav>
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="text-3xl font-bold mb-3">Our Services</h1>
        <p className="text-dark-400">Comprehensive coaching and career guidance to help you succeed in J&K government examinations.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {services?.map((s) => (
          <div key={s.id} className="card flex flex-col">
            <h2 className="text-xl font-bold">{s.title}</h2>
            <p className="text-3xl font-bold text-primary-400 mt-2">{formatCurrency(s.price)}</p>
            {s.duration && <p className="text-sm text-dark-400">{s.duration}</p>}
            {s.description && <p className="text-sm text-dark-300 mt-3">{s.description}</p>}
            {s.features && (s.features as string[]).length > 0 && (
              <ul className="mt-4 space-y-2 flex-1">
                {(s.features as string[]).map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />{f}</li>
                ))}
              </ul>
            )}
            <Link href="/contact" className="btn-primary mt-4 text-center w-full">Get Started</Link>
          </div>
        ))}
        {(!services || services.length === 0) && <div className="col-span-full text-center text-dark-400 py-12">No services available yet.</div>}
      </div>
    </div>
  );
}

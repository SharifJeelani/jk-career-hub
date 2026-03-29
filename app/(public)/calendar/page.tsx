// file: app/(public)/calendar/page.tsx
import { createAdminClient } from '@/lib/supabase/admin';
import Link from 'next/link';
import { ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

export const metadata = { title: 'Important Dates Calendar - JK Career Hub', description: 'Track all important exam dates, deadlines, and events for J&K government exams.' };

export default async function CalendarPage() {
  const supabase = createAdminClient();
  const today = new Date().toISOString().split('T')[0];

  // Get upcoming deadlines from posts
  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, post_type, last_date, exam_date, start_date, organization:organizations(name)')
    .eq('status', 'published')
    .gte('last_date', today)
    .order('last_date')
    .limit(50);

  // Get important dates
  const { data: importantDates } = await supabase
    .from('important_dates')
    .select('*')
    .eq('is_active', true)
    .gte('date', today)
    .order('date');

  const typeMap: Record<string, string> = { job: '/jobs', admission: '/admissions', entrance_exam: '/entrance-exams', scholarship: '/scholarships' };
  const typeColors: Record<string, string> = { job: 'bg-blue-500/20 text-blue-400', admission: 'bg-green-500/20 text-green-400', entrance_exam: 'bg-purple-500/20 text-purple-400', scholarship: 'bg-yellow-500/20 text-yellow-400' };

  // Group by month
  const grouped: Record<string, any[]> = {};
  for (const post of posts || []) {
    const month = new Date(post.last_date).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    if (!grouped[month]) grouped[month] = [];
    grouped[month].push({ ...post, type: 'deadline' });
  }
  for (const d of importantDates || []) {
    const month = new Date(d.date).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    if (!grouped[month]) grouped[month] = [];
    grouped[month].push({ ...d, type: 'important_date' });
  }

  return (
    <div className="container-main py-6">
      <nav className="flex items-center gap-1 text-xs text-dark-400 mb-4">
        <Link href="/" className="hover:text-dark-200">Home</Link><ChevronRight className="h-3 w-3" />
        <span className="text-dark-300">Calendar</span>
      </nav>
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2"><CalendarIcon className="h-6 w-6 text-primary-400" /> Important Dates & Deadlines</h1>
      {Object.keys(grouped).length > 0 ? (
        <div className="space-y-8">
          {Object.entries(grouped).map(([month, items]) => (
            <div key={month}>
              <h2 className="font-semibold text-lg text-primary-400 mb-3 sticky top-16 bg-dark-900 py-2 z-10">{month}</h2>
              <div className="space-y-2">
                {items.sort((a: any, b: any) => new Date(a.last_date || a.date).getTime() - new Date(b.last_date || b.date).getTime()).map((item: any, i: number) => (
                  <div key={i} className="card flex items-start gap-4">
                    <div className="text-center shrink-0 w-12">
                      <p className="text-2xl font-bold text-primary-400">{new Date(item.last_date || item.date).getDate()}</p>
                      <p className="text-xs text-dark-400">{new Date(item.last_date || item.date).toLocaleDateString('en-IN', { weekday: 'short' })}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      {item.type === 'deadline' ? (
                        <>
                          <span className={`text-xs px-2 py-0.5 rounded ${typeColors[item.post_type] || 'badge-info'}`}>{item.post_type?.replace(/_/g, ' ')}</span>
                          <Link href={`${typeMap[item.post_type] || '/jobs'}/${item.slug}`} className="block font-medium mt-1 hover:text-primary-400">{item.title}</Link>
                          <p className="text-xs text-dark-400">{(item.organization as any)?.name} &middot; Last Date: {formatDate(item.last_date)}</p>
                        </>
                      ) : (
                        <>
                          <span className="badge-info text-xs">{item.event_type || 'Event'}</span>
                          <p className="font-medium mt-1">{item.title}</p>
                          {item.description && <p className="text-xs text-dark-400 mt-1">{item.description}</p>}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-dark-400 py-12">No upcoming dates at the moment.</div>
      )}
    </div>
  );
}

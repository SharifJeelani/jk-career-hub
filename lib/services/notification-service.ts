// file: lib/services/notification-service.ts
import { createAdminClient } from '@/lib/supabase/admin';

export async function createNotification(data: {
  title: string; message: string; type?: string; link_url?: string; user_id?: string;
}) {
  const supabase = createAdminClient();
  const { error } = await supabase.from('notifications').insert({
    title: data.title, message: data.message,
    type: data.type || 'general', link_url: data.link_url || null,
    user_id: data.user_id || null,
  });
  if (error) console.error('Notification error:', error.message);
  return !error;
}

export async function notifyNewPost(post: { title: string; slug: string; post_type: string }) {
  const typeLabels: Record<string, string> = { job: 'Job', admission: 'Admission', entrance_exam: 'Exam', scholarship: 'Scholarship' };
  const typeMap: Record<string, string> = { job: '/jobs', admission: '/admissions', entrance_exam: '/entrance-exams', scholarship: '/scholarships' };
  return createNotification({
    title: `New ${typeLabels[post.post_type] || 'Post'}: ${post.title}`,
    message: `A new ${typeLabels[post.post_type]?.toLowerCase() || 'post'} has been published.`,
    type: 'new_post',
    link_url: `${typeMap[post.post_type] || '/jobs'}/${post.slug}`,
  });
}

export async function notifyResult(result: { title: string; slug: string }) {
  return createNotification({
    title: `Result: ${result.title}`,
    message: 'A new result has been published. Check it now!',
    type: 'result',
    link_url: `/results/${result.slug}`,
  });
}

export async function notifyDeadline(post: { title: string; slug: string; post_type: string; last_date: string }) {
  const typeMap: Record<string, string> = { job: '/jobs', admission: '/admissions', entrance_exam: '/entrance-exams', scholarship: '/scholarships' };
  return createNotification({
    title: `Deadline Approaching: ${post.title}`,
    message: `Last date: ${post.last_date}. Apply before it's too late!`,
    type: 'deadline',
    link_url: `${typeMap[post.post_type] || '/jobs'}/${post.slug}`,
  });
}

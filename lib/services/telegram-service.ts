// file: lib/services/telegram-service.ts

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID;

export async function sendTelegramMessage(text: string, chatId?: string): Promise<boolean> {
  if (!BOT_TOKEN) {
    console.warn('TELEGRAM_BOT_TOKEN not set, skipping Telegram message');
    return false;
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId || CHANNEL_ID,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: false,
      }),
    });
    const data = await res.json();
    if (!data.ok) { console.error('Telegram error:', data.description); return false; }
    return true;
  } catch (err) {
    console.error('Telegram service error:', err);
    return false;
  }
}

export async function postNewJobToTelegram(post: {
  title: string; slug: string; post_type: string; organization_name?: string;
  last_date?: string; total_vacancies?: number;
}) {
  const typeLabels: Record<string, string> = { job: 'JOB', admission: 'ADMISSION', entrance_exam: 'EXAM', scholarship: 'SCHOLARSHIP' };
  const typeMap: Record<string, string> = { job: 'jobs', admission: 'admissions', entrance_exam: 'entrance-exams', scholarship: 'scholarships' };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jkcareerhub.com';

  let message = `🔔 <b>NEW ${typeLabels[post.post_type] || 'POST'}</b>\n\n`;
  message += `📋 <b>${post.title}</b>\n`;
  if (post.organization_name) message += `🏢 ${post.organization_name}\n`;
  if (post.total_vacancies) message += `👥 Vacancies: ${post.total_vacancies}\n`;
  if (post.last_date) message += `📅 Last Date: ${post.last_date}\n`;
  message += `\n🔗 <a href="${baseUrl}/${typeMap[post.post_type] || 'jobs'}/${post.slug}">View Details</a>`;
  message += `\n\n📱 @jkcareerhub`;

  return sendTelegramMessage(message);
}

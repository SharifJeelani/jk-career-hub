// file: app/api/notifications/telegram/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { sendTelegramMessage } from '@/lib/services/telegram-service';

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    const { data: u } = await supabase.from('users').select('role').eq('auth_id', user.id).single();
    if (!u || !['admin', 'editor'].includes(u.role)) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const { title, message, link_url } = await request.json();
    let text = `📢 <b>${title}</b>\n\n${message}`;
    if (link_url) text += `\n\n🔗 <a href="${link_url}">View Details</a>`;

    const sent = await sendTelegramMessage(text);
    return NextResponse.json({ success: sent });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

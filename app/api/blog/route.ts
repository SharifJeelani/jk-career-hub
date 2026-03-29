// file: app/api/blog/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { generateSlug } from '@/lib/utils/slug';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const published = searchParams.get('published');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');
    const admin = createAdminClient();
    let query = admin.from('blog_posts').select('*, author:users(id, name, avatar_url)', { count: 'exact' });
    if (published === 'true') query = query.eq('is_published', true);
    query = query.order('created_at', { ascending: false }).range(offset, offset + limit - 1);
    const { data, error, count } = await query;
    if (error) throw error;
    return NextResponse.json({ success: true, data, count });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    const { data: u } = await supabase.from('users').select('id, role').eq('auth_id', user.id).single();
    if (!u || !['admin', 'editor'].includes(u.role)) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    const body = await request.json();
    if (!body.slug) body.slug = generateSlug(body.title);
    body.author_id = u.id;
    if (body.is_published && !body.published_at) body.published_at = new Date().toISOString();
    const admin = createAdminClient();
    const { data, error } = await admin.from('blog_posts').insert(body).select().single();
    if (error) throw error;
    return NextResponse.json({ success: true, data });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    const { data: u } = await supabase.from('users').select('role').eq('auth_id', user.id).single();
    if (!u || !['admin', 'editor'].includes(u.role)) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    const body = await request.json();
    const { id, ...updateData } = body;
    if (updateData.is_published && !updateData.published_at) updateData.published_at = new Date().toISOString();
    const admin = createAdminClient();
    const { data, error } = await admin.from('blog_posts').update(updateData).eq('id', id).select().single();
    if (error) throw error;
    return NextResponse.json({ success: true, data });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    const { data: u } = await supabase.from('users').select('role').eq('auth_id', user.id).single();
    if (u?.role !== 'admin') return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    const { searchParams } = new URL(request.url);
    const admin = createAdminClient();
    const { error } = await admin.from('blog_posts').delete().eq('id', searchParams.get('id')!);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

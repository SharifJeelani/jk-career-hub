// file: app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q')?.trim();
    if (!q || q.length < 2) return NextResponse.json({ success: true, data: [], count: 0 });
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');
    const type = searchParams.get('type');
    const supabase = createAdminClient();

    // Use the search_posts RPC for full-text search
    const { data, error } = await supabase.rpc('search_posts', { search_query: q, result_limit: limit, result_offset: offset });
    if (error) throw error;

    let results = data || [];
    if (type) results = results.filter((r: any) => r.post_type === type);

    return NextResponse.json({ success: true, data: results, count: results.length });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

// file: app/api/payments/verify/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, plan_id } = await request.json();
    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (!secret) return NextResponse.json({ success: false, error: 'Payment gateway not configured' }, { status: 500 });

    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ success: false, error: 'Invalid payment signature' }, { status: 400 });
    }

    // Save subscription
    const { data: profile } = await supabase.from('users').select('id').eq('auth_id', user.id).single();
    if (!profile) return NextResponse.json({ success: false, error: 'Profile not found' }, { status: 404 });

    const admin = createAdminClient();
    await admin.from('subscriptions').insert({
      user_id: profile.id,
      plan_id: plan_id || 'premium',
      payment_id: razorpay_payment_id,
      order_id: razorpay_order_id,
      status: 'active',
      starts_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });

    return NextResponse.json({ success: true, message: 'Payment verified and subscription activated' });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

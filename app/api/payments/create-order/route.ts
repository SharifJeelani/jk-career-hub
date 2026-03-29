// file: app/api/payments/create-order/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import crypto from 'crypto';

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
      return NextResponse.json({ success: false, error: 'Payment gateway not configured' }, { status: 500 });
    }

    const { amount, currency = 'INR', notes = {} } = await request.json();
    if (!amount || amount < 1) return NextResponse.json({ success: false, error: 'Invalid amount' }, { status: 400 });

    const auth = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');
    const res = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: Math.round(amount * 100), currency, notes: { ...notes, user_id: user.id } }),
    });

    const order = await res.json();
    if (order.error) throw new Error(order.error.description);

    return NextResponse.json({ success: true, data: { order_id: order.id, amount: order.amount, currency: order.currency, key: RAZORPAY_KEY_ID } });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

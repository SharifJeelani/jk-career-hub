// file: app/api/webhooks/razorpay/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-razorpay-signature');
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret || !signature) {
      return NextResponse.json({ error: 'Missing configuration' }, { status: 400 });
    }

    const expectedSignature = crypto.createHmac('sha256', webhookSecret).update(body).digest('hex');
    if (expectedSignature !== signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const event = JSON.parse(body);
    const supabase = createAdminClient();

    if (event.event === 'payment.captured') {
      const payment = event.payload.payment.entity;
      await supabase.from('subscriptions').update({ status: 'active' }).eq('payment_id', payment.id);
    }

    if (event.event === 'payment.failed') {
      const payment = event.payload.payment.entity;
      await supabase.from('subscriptions').update({ status: 'failed' }).eq('order_id', payment.order_id);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

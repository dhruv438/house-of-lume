import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderPayload,
      orderItemsPayload,
      userId,
    } = await req.json();

    // Step 1: Verify the payment signature (prevents fraud)
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Payment verification failed. Invalid signature.' }, { status: 400 });
    }

    // Step 2: Save the verified order to the database
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        ...orderPayload,
        user_id: userId || null,
        status: 'paid',
        payment_status: 'paid',
        razorpay_order_id,
        razorpay_payment_id,
      })
      .select()
      .single();

    if (orderError || !order) {
      console.error('Order save error:', orderError);
      return NextResponse.json({ error: 'Failed to save order' }, { status: 500 });
    }

    // Step 3: Save the order items
    const itemsWithOrderId = orderItemsPayload.map((item: any) => ({
      ...item,
      order_id: order.id,
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(itemsWithOrderId);

    if (itemsError) {
      console.error('Order items save error:', itemsError);
      // Don't fail — order was saved, just log the error
    }

    // Step 4: Auto-create order in Shiprocket
    try {
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
      fetch(`${appUrl}/api/shiprocket/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: order.id }),
      }).catch(e => console.error('Background shiprocket push error:', e));
    } catch (e) {
      console.error('Shiprocket trigger error:', e);
    }

    return NextResponse.json({ success: true, orderId: order.id, orderNumber: order.order_number });
  } catch (error: any) {
    console.error('Payment verify error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

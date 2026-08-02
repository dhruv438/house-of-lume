import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { mapShiprocketStatus } from '@/lib/shiprocket';

/**
 * POST /api/shiprocket/webhook
 * Shiprocket calls this URL automatically every time a shipment status changes.
 * We verify the AWB, map the status, and update the order in the database.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log('Shiprocket webhook received:', JSON.stringify(body, null, 2));

    // Shiprocket sends different payload structures — handle both
    const awb = body.awb || body.awb_code || body.data?.awb_code;
    const rawStatus = body.current_status || body.status || body.data?.current_status;

    if (!awb || !rawStatus) {
      console.warn('Shiprocket webhook: missing awb or status', body);
      return NextResponse.json({ received: true });
    }

    const { orderStatus, trackingStatus } = mapShiprocketStatus(rawStatus);

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Find the order by AWB number
    const { data: order, error: findError } = await supabase
      .from('orders')
      .select('id, status')
      .eq('awb_number', awb)
      .single();

    if (findError || !order) {
      console.warn(`Shiprocket webhook: order not found for AWB ${awb}`);
      return NextResponse.json({ received: true });
    }

    // Build update payload
    const updatePayload: any = { tracking_status: trackingStatus };

    if (orderStatus && order.status !== orderStatus) {
      updatePayload.status = orderStatus;
      if (orderStatus === 'delivered') {
        updatePayload.delivered_at = new Date().toISOString();
      }
    }

    await supabase.from('orders').update(updatePayload).eq('id', order.id);

    console.log(`✅ Order ${order.id} updated: status=${orderStatus || 'unchanged'}, tracking=${trackingStatus}`);

    // Always return 200 — Shiprocket will retry if we don't respond
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Shiprocket webhook error:', error);
    // Still return 200 to prevent Shiprocket from retrying endlessly
    return NextResponse.json({ received: true });
  }
}

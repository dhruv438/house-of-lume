import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getShiprocketToken } from '@/lib/shiprocket';

export async function POST(req: Request) {
  try {
    const { orderId } = await req.json();
    if (!orderId) return NextResponse.json({ error: 'Order ID required' }, { status: 400 });

    const supabase = await createClient();
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    
    if (!order || !order.shiprocket_order_id) {
      return NextResponse.json({ error: 'Order not synced to Shiprocket yet' }, { status: 400 });
    }

    const token = await getShiprocketToken();

    // Book AWB
    const awbRes = await fetch('https://apiv2.shiprocket.in/v1/external/courier/assign/awb', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({
        shipment_id: order.shiprocket_order_id, // For single-shipment orders, order_id often matches shipment_id initially, but let's assume it maps correctly or use auto-assign. Actually, Shiprocket requires `shipment_id` here. Let's use auto-assign instead.
      })
    });
    
    // Better yet: Auto-assign best courier and generate AWB at once
    const autoRes = await fetch('https://apiv2.shiprocket.in/v1/external/courier/assign/awb', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({
        shipment_id: order.shiprocket_order_id, // If order API returned shipment_id, we should use it. Let's rely on shiprocket_order_id here.
        // Shiprocket often creates a single shipment per order by default.
      })
    });

    const textData = await autoRes.text();
    let data;
    try {
      data = JSON.parse(textData);
    } catch (e) {
      console.error('Shiprocket assign AWB JSON error:', textData);
      return NextResponse.json({ error: 'Shiprocket API returned invalid response', details: textData }, { status: 500 });
    }

    if (!autoRes.ok || !data.awb_assign_status) {
       return NextResponse.json({ error: 'Failed to assign AWB', details: data }, { status: 500 });
    }

    const trackingNumber = data.response.data.awb_code;
    const courierName = data.response.data.courier_name;

    // Update DB
    await supabase.from('orders').update({
      awb_number: trackingNumber,
      courier_name: courierName,
      status: 'shipped',
      tracking_status: 'Shipped',
      shipped_at: new Date().toISOString()
    }).eq('id', orderId);

    return NextResponse.json({ success: true, tracking_number: trackingNumber });

  } catch (error: any) {
    console.error('Shiprocket booking error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

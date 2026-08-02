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
      return NextResponse.json({ error: 'Order not synced to Shiprocket' }, { status: 400 });
    }

    const token = await getShiprocketToken();

    // Generate Label
    const res = await fetch('https://apiv2.shiprocket.in/v1/external/courier/generate/label', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({
        shipment_id: [order.shiprocket_order_id], // Requires array of shipment IDs
      })
    });

    const data = await res.json();
    if (!res.ok || !data.label_created) {
      return NextResponse.json({ error: 'Failed to generate label', details: data }, { status: 500 });
    }

    return NextResponse.json({ success: true, label_url: data.label_url });

  } catch (error: any) {
    console.error('Shiprocket label error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

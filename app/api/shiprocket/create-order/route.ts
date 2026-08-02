import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getShiprocketToken } from '@/lib/shiprocket';

export async function POST(req: Request) {
  try {
    const { orderId } = await req.json();
    if (!orderId) return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Fetch order + items
    const { data: order, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product:products(*))')
      .eq('id', orderId)
      .single();

    if (error || !order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    if (order.shiprocket_order_id) return NextResponse.json({ success: true, alreadyExists: true, shiprocket_order_id: order.shiprocket_order_id });

    // Calculate dimensions
    const totalWeight = order.order_items.reduce((sum: number, item: any) => sum + (item.product?.weight_grams || 500) * item.quantity, 0) / 1000;
    
    // Build Payload
    const dateStr = new Date(order.created_at).toISOString().replace(/T.*/, ' 12:00');
    const addr = order.shipping_address;
    
    const payload = {
      order_id: order.order_number || `HOL-${order.id.split('-')[0].toUpperCase()}`,
      order_date: dateStr,
      pickup_location: "Primary",
      billing_customer_name: addr.full_name || "Customer",
      billing_last_name: "",
      billing_address: `${addr.flat_no ? addr.flat_no + ', ' : ''}${addr.address_line1 || "Unknown"}`,
      billing_address_2: addr.landmark || addr.address_line2 || "",
      billing_city: addr.city || "Mumbai",
      billing_pincode: addr.pincode || "400001",
      billing_state: addr.state || "Maharashtra",
      billing_country: "India",
      billing_email: addr.email || "support@houseoflume.in",
      billing_phone: addr.phone || "9999999999",
      shipping_is_billing: true,
      order_items: order.order_items.map((item: any) => ({
        name: item.product?.name || 'Candle',
        sku: item.product?.id?.split('-')[0] || 'SKU-001',
        units: item.quantity,
        selling_price: item.price_at_time || 0,
      })),
      payment_method: "Prepaid",
      sub_total: order.total_amount,
      length: 15,
      breadth: 10,
      height: 10,
      weight: totalWeight || 0.5,
    };

    const token = await getShiprocketToken();
    const res = await fetch('https://apiv2.shiprocket.in/v1/external/orders/create/adhoc', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const textData = await res.text();
    let data;
    try {
      data = JSON.parse(textData);
    } catch (e) {
      console.error('Shiprocket creation JSON error:', textData);
      return NextResponse.json({ error: 'Shiprocket API returned invalid response', details: textData }, { status: 500 });
    }

    if (!res.ok) {
      console.error('Shiprocket creation error:', data);
      return NextResponse.json({ error: 'Shiprocket API error', details: data }, { status: 500 });
    }

    // Save ID back to DB
    await supabase.from('orders').update({ shiprocket_order_id: data.shipment_id }).eq('id', orderId);

    return NextResponse.json({ success: true, shiprocket_order_id: data.shipment_id });

  } catch (error: any) {
    console.error('Shiprocket order creation failed:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

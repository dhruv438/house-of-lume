import { NextRequest, NextResponse } from 'next/server';
import { getShiprocketToken } from '@/lib/shiprocket';

/**
 * POST /api/shiprocket/register
 * Called by Admin when marking an order as Shipped.
 * Registers the AWB with Shiprocket so it starts sending webhook updates.
 */
export async function POST(req: NextRequest) {
  try {
    const { awb } = await req.json();

    if (!awb) {
      return NextResponse.json({ error: 'AWB number required' }, { status: 400 });
    }

    const token = await getShiprocketToken();

    // Register AWB for tracking with Shiprocket
    const res = await fetch('https://apiv2.shiprocket.in/v1/external/courier/track/awbs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ awbs: [awb] }),
    });

    const data = await res.json();
    console.log('Shiprocket track registration:', data);

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('Shiprocket register error:', error);
    // Non-fatal — order is already marked as shipped in DB
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

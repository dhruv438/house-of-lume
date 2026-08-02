import { NextRequest, NextResponse } from 'next/server';
import { getShiprocketToken } from '@/lib/shiprocket';
import { createClient } from '@supabase/supabase-js';

const DEFAULT_PICKUP_PINCODE = '721152'; // Paskura, West Bengal (Store location)
const METRO_CITIES = ['delhi', 'mumbai', 'bangalore', 'bengaluru', 'chennai', 'hyderabad', 'kolkata', 'pune', 'ahmedabad'];
const SPECIAL_STATES = ['jammu and kashmir', 'ladakh', 'assam', 'meghalaya', 'manipur', 'mizoram', 'nagaland', 'tripura', 'arunachal pradesh', 'sikkim', 'andaman and nicobar islands', 'lakshadweep'];

export async function POST(req: NextRequest) {
  try {
    const { pincode, state, weightGrams = 500, subtotal = 0 } = await req.json();

    if (!pincode || !/^\d{6}$/.test(pincode.trim())) {
      return NextResponse.json({ error: 'Please provide a valid 6-digit PIN code.' }, { status: 400 });
    }

    const cleanPincode = pincode.trim();

    // Step 1: Check site settings for free shipping threshold & pickup postcode
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data: settings } = await supabase
      .from('site_settings')
      .select('key, value')
      .in('key', ['shipping_free_threshold', 'shipping_standard_rate', 'pickup_pincode']);

    const settingsMap = (settings || []).reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {} as Record<string, string>);

    const freeThreshold = settingsMap['shipping_free_threshold'] ? Number(settingsMap['shipping_free_threshold']) : 999;
    const pickupPincode = settingsMap['pickup_pincode'] || DEFAULT_PICKUP_PINCODE;
    const fallbackStandardRate = settingsMap['shipping_standard_rate'] ? Number(settingsMap['shipping_standard_rate']) : 99;

    // Free shipping threshold check
    if (subtotal >= freeThreshold) {
      return NextResponse.json({
        success: true,
        shippingFee: 0,
        courierName: 'Free Delivery',
        estimatedDays: '3–5 Days',
        isFreeShipping: true,
        threshold: freeThreshold,
        source: 'threshold',
      });
    }

    // Step 2: Try fetching real-time rates from Shiprocket API
    try {
      const token = await getShiprocketToken();
      const weightKg = (weightGrams / 1000).toFixed(2);

      const shiprocketUrl = `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?pickup_postcode=${pickupPincode}&delivery_postcode=${cleanPincode}&weight=${weightKg}&cod=0`;

      const res = await fetch(shiprocketUrl, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const srData = await res.json();
        const couriers = srData?.data?.available_courier_companies;

        if (Array.isArray(couriers) && couriers.length > 0) {
          // Sort couriers by freight rate ascending
          const sortedCouriers = [...couriers].sort((a, b) => {
            const rateA = Number(a.rate || a.freight_charge || 999);
            const rateB = Number(b.rate || b.freight_charge || 999);
            return rateA - rateB;
          });

          const bestCourier = sortedCouriers[0];
          const calculatedRate = Math.round(Number(bestCourier.rate || bestCourier.freight_charge || fallbackStandardRate));
          const etd = bestCourier.etd ? `${bestCourier.etd} Days` : '3–5 Days';

          return NextResponse.json({
            success: true,
            shippingFee: calculatedRate,
            courierName: bestCourier.courier_name || 'Standard Courier',
            estimatedDays: etd,
            isFreeShipping: false,
            threshold: freeThreshold,
            source: 'shiprocket',
          });
        }
      }
    } catch (e) {
      console.warn('Shiprocket live rate check error, switching to zone fallback:', e);
    }

    // Step 3: Smart Zone Fallback if Shiprocket API is offline/unserviceable
    let calculatedRate = fallbackStandardRate;
    let estimatedDays = '4–6 Days';
    let zoneName = 'Standard National';

    const normalizedState = (state || '').toLowerCase().trim();

    if (normalizedState === 'west bengal' || cleanPincode.startsWith('70') || cleanPincode.startsWith('71') || cleanPincode.startsWith('72')) {
      calculatedRate = 49;
      estimatedDays = '2–3 Days';
      zoneName = 'Local (West Bengal)';
    } else if (SPECIAL_STATES.some(s => normalizedState.includes(s)) || cleanPincode.startsWith('79') || cleanPincode.startsWith('19') || cleanPincode.startsWith('74')) {
      calculatedRate = 149;
      estimatedDays = '6–8 Days';
      zoneName = 'Special Regional';
    } else if (METRO_CITIES.some(m => normalizedState.includes(m))) {
      calculatedRate = 79;
      estimatedDays = '3–4 Days';
      zoneName = 'Metro Express';
    }

    return NextResponse.json({
      success: true,
      shippingFee: calculatedRate,
      courierName: `Standard Shipping (${zoneName})`,
      estimatedDays,
      isFreeShipping: false,
      threshold: freeThreshold,
      source: 'zone_fallback',
    });

  } catch (error: any) {
    console.error('Shipping calculation API error:', error);
    return NextResponse.json({ error: 'Failed to calculate shipping charge' }, { status: 500 });
  }
}

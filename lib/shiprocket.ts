/**
 * Shiprocket API helper — handles authentication token caching
 * Token is valid for 10 days, so we cache it in a module-level variable
 */

let cachedToken: string | null = null;
let tokenExpiry: number = 0;

export async function getShiprocketToken(): Promise<string> {
  const now = Date.now();

  // Return cached token if still valid (with 1hr buffer before expiry)
  if (cachedToken && now < tokenExpiry - 3600000) {
    return cachedToken;
  }

  const res = await fetch('https://apiv2.shiprocket.in/v1/external/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.SHIPROCKET_EMAIL,
      password: process.env.SHIPROCKET_PASSWORD,
    }),
  });

  const textData = await res.text();
  if (!res.ok) {
    console.error('Shiprocket auth failed:', textData);
    throw new Error('Failed to authenticate with Shiprocket');
  }

  let data;
  try {
    data = JSON.parse(textData);
  } catch (e) {
    console.error('Shiprocket auth JSON error:', textData);
    throw new Error('Shiprocket auth response was invalid');
  }
  cachedToken = data.token;
  // Token expires in 10 days
  tokenExpiry = now + 10 * 24 * 60 * 60 * 1000;

  return cachedToken!;
}

/**
 * Map Shiprocket status codes to our internal order statuses
 */
export function mapShiprocketStatus(shiprocketStatus: string): {
  orderStatus: string | null;
  trackingStatus: string;
} {
  const s = shiprocketStatus?.toUpperCase() || '';

  if (['DELIVERED', 'DELIVERY_DONE'].some(x => s.includes(x))) {
    return { orderStatus: 'delivered', trackingStatus: 'Delivered' };
  }
  if (['OUT FOR DELIVERY', 'OUT_FOR_DELIVERY'].some(x => s.includes(x))) {
    return { orderStatus: null, trackingStatus: 'Out for Delivery' };
  }
  if (['IN TRANSIT', 'IN_TRANSIT', 'PICKED UP', 'PICKED_UP', 'SHIPMENT CREATED'].some(x => s.includes(x))) {
    return { orderStatus: null, trackingStatus: shiprocketStatus };
  }
  if (['RTO', 'RETURNED', 'RETURN TO ORIGIN'].some(x => s.includes(x))) {
    return { orderStatus: 'returned', trackingStatus: 'Returned to Origin' };
  }
  if (['LOST', 'MISSING'].some(x => s.includes(x))) {
    return { orderStatus: 'returned', trackingStatus: 'Lost in Transit' };
  }

  return { orderStatus: null, trackingStatus: shiprocketStatus };
}

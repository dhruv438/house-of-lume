import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Package } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';


export default async function GuestOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;

  // Use service role key to bypass RLS since this is a public guest tracking page
  // UUIDs act as secure unguessable tokens
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const supabase = createClient(supabaseUrl, supabaseKey);

  // Fetch real order
  const { data: order } = await supabase
    .from('orders')
    .select('*, order_items(*, product:products(name, image))')
    .eq('id', orderId)
    .single();

  if (!order) {
    notFound();
  }


  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const status = order.status ? order.status.charAt(0).toUpperCase() + order.status.slice(1) : 'Processing';
  const displayId = order.order_number || order.id.split('-')[0].toUpperCase();
  const date = order.created_at ? formatDate(order.created_at) : 'Unknown Date';

  const subtotal = order.total_amount || 0;
  const shippingAddress = order.shipping_address || {};

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', padding: '40px 20px' }}>
      <div className="container-wide" style={{ maxWidth: '1000px', margin: '0 auto', background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px', borderRadius: '16px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px', borderBottom: '1px solid var(--border-color)', paddingBottom: '32px' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', textDecoration: 'none', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
            <ArrowLeft size={14} /> Continue Shopping
          </Link>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', margin: '0 0 8px 0', lineHeight: 1.2 }}>
                Order #{displayId}
              </h2>
              <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px' }}>Placed on {date}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--cream)', border: '1px solid var(--border-color)', padding: '8px 16px', borderRadius: '999px' }}>
                <Package size={14} color="var(--gold-dark)" />
                <span className="label-caps" style={{ color: 'var(--ember)', fontSize: '10px', fontWeight: 600 }}>{status}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Layout for Order Info */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', marginBottom: '48px', borderBottom: '1px solid var(--border-color)', paddingBottom: '48px' }}>
          
          {/* Items List */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--ember)', marginBottom: '24px' }}>Items</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {order.order_items?.map((item: any, idx: number) => (
                <div key={idx} style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ position: 'relative', width: '80px', height: '80px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden', flexShrink: 0 }}>
                    {item.product?.image ? (
                      <Image src={item.product.image} alt={item.product.name || 'Product'} fill style={{ objectFit: 'cover' }} />
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '1.5rem' }}>🕯️</div>
                    )}
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', margin: '0 0 4px 0' }}>{item.product?.name || 'Unknown Product'}</p>
                    {(item.selected_scent || item.selected_color) && (
                      <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '9px', marginBottom: '8px' }}>
                        {item.selected_scent} {item.selected_scent && item.selected_color && '•'} {item.selected_color}
                      </p>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px' }}>Qty: {item.quantity}</p>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600, color: 'var(--ember)' }}>₹{((item.price_at_time || 0) * (item.quantity || 1)).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary & Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            <div style={{ background: 'var(--cream-high)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px', marginTop: 0 }}>Order Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--muted)' }}>
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 600, color: 'var(--ember)', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
                  <span>Total</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '16px' }}>Shipping Information</h3>
              <div style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
                {shippingAddress.full_name ? (
                  <>
                    <p style={{ fontWeight: 500, color: 'var(--ember)', marginBottom: '4px' }}>{shippingAddress.full_name}</p>
                    <p>{shippingAddress.address_line1} {shippingAddress.address_line2}</p>
                    <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.pincode}</p>
                    {shippingAddress.phone && <p style={{ marginTop: '8px' }}>Phone: {shippingAddress.phone}</p>}
                  </>
                ) : (
                  <p>No shipping address provided.</p>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Live Tracking Section */}
        {(order.awb_number || order.tracking_status) && (
          <div style={{ marginBottom: '40px', padding: '32px', background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(116,89,66,0.06) 100%)', border: '1px solid var(--gold)', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--ember)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Package size={18} color="var(--gold)" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', margin: 0 }}>Live Tracking</h3>
                <p style={{ fontSize: '12px', color: 'var(--muted)', margin: 0 }}>Auto-updated by Shiprocket</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
              {order.tracking_status && (
                <div>
                  <p className="label-caps" style={{ fontSize: '10px', color: 'var(--muted)', marginBottom: '6px' }}>Current Status</p>
                  <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ember)' }}>{order.tracking_status}</p>
                </div>
              )}
              {order.courier_name && (
                <div>
                  <p className="label-caps" style={{ fontSize: '10px', color: 'var(--muted)', marginBottom: '6px' }}>Courier</p>
                  <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ember)' }}>{order.courier_name}</p>
                </div>
              )}
              {order.awb_number && (
                <div>
                  <p className="label-caps" style={{ fontSize: '10px', color: 'var(--muted)', marginBottom: '6px' }}>AWB Number</p>
                  <p style={{ fontSize: '14px', fontFamily: 'monospace', fontWeight: 600, color: 'var(--ember)' }}>{order.awb_number}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Support CTA */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '13px', color: 'var(--muted)' }}>
            Need help with this order? <Link href="/contact" style={{ color: 'var(--gold-dark)', fontWeight: 600, textDecoration: 'none', marginLeft: '4px' }}>Contact Support</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

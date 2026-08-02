import Link from 'next/link';
import { ArrowLeft, Package, User, CreditCard } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function AdminOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const supabase = await createClient();

  const { data: order, error } = await supabase
    .from('orders')
    .select('*, order_items(*, product:products(*))')
    .eq('id', resolvedParams.id)
    .single();

  if (error || !order) {
    console.error('Order query error:', error);
    return notFound();
  }

  const address = order.shipping_address || {};
  const amount = order.total_amount ? order.total_amount : (order.amount / 100);

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <Link href="/admin/orders" style={{ color: 'var(--muted)', display: 'flex', alignItems: 'center', transition: 'color 0.2s ease' }}>
          <ArrowLeft size={20} />
        </Link>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>
          Order {order.order_number || `#${order.id.split('-')[0].toUpperCase()}`}
        </h1>
        <span className="label-caps" style={{ 
          background: order.status === 'processing' ? 'rgba(201,168,76,0.1)' : 'rgba(76,175,80,0.1)', 
          color: order.status === 'processing' ? 'var(--gold-dark)' : 'var(--success)', 
          padding: '6px 12px', 
          fontSize: '10px' 
        }}>
          {order.status}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Items</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '14px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ textAlign: 'left', paddingBottom: '16px', color: 'var(--muted)', fontWeight: 400 }}>Product</th>
                  <th style={{ textAlign: 'right', paddingBottom: '16px', color: 'var(--muted)', fontWeight: 400 }}>Price</th>
                  <th style={{ textAlign: 'center', paddingBottom: '16px', color: 'var(--muted)', fontWeight: 400 }}>Qty</th>
                  <th style={{ textAlign: 'right', paddingBottom: '16px', color: 'var(--muted)', fontWeight: 400 }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.order_items?.map((item: any) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '24px 0', color: 'var(--ember)' }}>{item.product?.name || 'Unknown Product'}</td>
                    <td style={{ padding: '24px 0', textAlign: 'right', color: 'var(--muted)' }}>₹{formatPrice(item.price_at_time)}</td>
                    <td style={{ padding: '24px 0', textAlign: 'center', color: 'var(--muted)' }}>{item.quantity}</td>
                    <td style={{ padding: '24px 0', textAlign: 'right', color: 'var(--ember)', fontWeight: 600 }}>₹{formatPrice(item.price_at_time * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px', fontFamily: 'var(--font-body)', fontSize: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                <span style={{ color: 'var(--muted)' }}>Subtotal</span>
                <span style={{ color: 'var(--ember)' }}>₹{formatPrice(amount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                <span style={{ color: 'var(--muted)' }}>Shipping</span>
                <span style={{ color: 'var(--ember)' }}>₹0.00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '250px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                <span style={{ color: 'var(--ember)', fontWeight: 600 }}>Total</span>
                <span style={{ color: 'var(--ember)', fontWeight: 600, fontSize: '18px' }}>₹{formatPrice(amount)}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <User size={20} color="var(--gold-dark)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)' }}>Customer</h2>
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--charcoal)', lineHeight: 1.8 }}>
              <p style={{ fontWeight: 600 }}>{address.full_name || order.profile?.full_name || 'Guest User'}</p>
              <p style={{ color: 'var(--gold-dark)', textDecoration: 'underline' }}>{address.email || 'No email provided'}</p>
              <p>{address.phone || 'No phone provided'}</p>
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <Package size={20} color="var(--gold-dark)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)' }}>Shipping Address</h2>
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--charcoal)', lineHeight: 1.8 }}>
              <p>{address.address_line1 || 'No address line 1'}</p>
              <p>{address.city || ''}, {address.state || ''} {address.pincode || ''}</p>
              <p>{address.country || 'India'}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

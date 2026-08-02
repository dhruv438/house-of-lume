import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, ShoppingBag } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatPrice, formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function AdminCustomerDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const supabase = await createClient();
  
  // Fetch profile and all their orders
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*, orders(*)')
    .eq('id', resolvedParams.id)
    .single();

  if (error || !profile) {
    return notFound();
  }

  const orders = profile.orders || [];
  const completedOrders = orders.filter((o: any) => o.status !== 'cancelled' && o.status !== 'failed');
  const lifetimeValue = completedOrders.reduce((acc: number, curr: any) => acc + (Number(curr.amount) || 0), 0);

  // Grab the most recent shipping address for contact info if available
  const sortedOrders = [...orders].sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const lastOrder = sortedOrders.length > 0 ? sortedOrders[0] : null;
  const addressObj = lastOrder?.shipping_address || {};

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <Link href="/admin/customers" style={{ color: 'var(--muted)', display: 'flex', alignItems: 'center', transition: 'color 0.2s ease' }}>
          <ArrowLeft size={20} />
        </Link>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>{profile.full_name || 'Guest User'}</h1>
        {completedOrders.length >= 3 && (
          <span className="label-caps" style={{ background: 'rgba(201,168,76,0.1)', color: 'var(--gold-dark)', padding: '6px 12px', fontSize: '10px' }}>VIP</span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
        
        {/* Left Column: Customer Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Contact Info</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--charcoal)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={16} color="var(--muted)" />
                <a href={`mailto:${addressObj.email || 'N/A'}`} style={{ color: 'var(--gold-dark)', textDecoration: 'underline' }}>{addressObj.email || 'No email on file'}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={16} color="var(--muted)" />
                <span>{addressObj.phone || 'No phone on file'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={16} color="var(--muted)" style={{ marginTop: '4px' }} />
                <span>
                  {addressObj.address_line1 ? (
                    <>{addressObj.address_line1}, {addressObj.city}, {addressObj.state} {addressObj.pincode}</>
                  ) : 'No address on file'}
                </span>
              </div>
            </div>
            
            <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-color)' }}>
              <p className="label-caps" style={{ color: 'var(--muted)', marginBottom: '8px' }}>Customer Since</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--ember)' }}>{formatDate(profile.created_at)}</p>
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Lifetime Value</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <p className="label-caps" style={{ color: 'var(--muted)' }}>Total Spent</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '24px', color: 'var(--ember)', fontWeight: 600 }}>₹{formatPrice(lifetimeValue)}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p className="label-caps" style={{ color: 'var(--muted)' }}>Total Orders</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--ember)', fontWeight: 500 }}>{completedOrders.length}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Order History */}
        <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <ShoppingBag size={20} color="var(--gold-dark)" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)' }}>Order History</h2>
          </div>
          
          {orders.length > 0 ? (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '14px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '16px 0', color: 'var(--muted)', fontWeight: 600 }}>Order</th>
                  <th style={{ padding: '16px 0', color: 'var(--muted)', fontWeight: 600 }}>Date</th>
                  <th style={{ padding: '16px 0', color: 'var(--muted)', fontWeight: 600 }}>Status</th>
                  <th style={{ padding: '16px 0', color: 'var(--muted)', fontWeight: 600, textAlign: 'right' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {sortedOrders.map((order: any) => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '24px 0' }}>
                      <Link href={`/admin/orders/${order.id}`} style={{ color: 'var(--gold-dark)', textDecoration: 'underline', fontWeight: 500 }}>
                        {order.order_number || `#${order.id.split('-')[0].toUpperCase()}`}
                      </Link>
                    </td>
                    <td style={{ padding: '24px 0', color: 'var(--muted)' }}>{formatDate(order.created_at)}</td>
                    <td style={{ padding: '24px 0' }}>
                      <span className="label-caps" style={{ 
                        padding: '4px 8px', 
                        fontSize: '9px',
                        background: order.status === 'processing' ? 'rgba(201,168,76,0.1)' : 'rgba(76,175,80,0.1)',
                        color: order.status === 'processing' ? 'var(--gold-dark)' : 'var(--success)'
                      }}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ padding: '24px 0', textAlign: 'right', color: 'var(--ember)', fontWeight: 600 }}>
                      ₹{formatPrice(order.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ padding: '24px 0', color: 'var(--muted)', textAlign: 'center' }}>No orders found for this customer.</div>
          )}
        </div>

      </div>
    </div>
  );
}

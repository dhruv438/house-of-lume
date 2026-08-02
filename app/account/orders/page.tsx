import Link from 'next/link';
import { Package, ChevronRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function OrderHistoryPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch real orders and their items
  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  // Format date helper
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px', minHeight: '600px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
        <Package size={24} color="var(--gold-dark)" />
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Order History</h2>
      </div>

      {orders && orders.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {orders.map((order) => {
            const itemCount = order.order_items?.reduce((sum: number, item: any) => sum + (item.quantity || 1), 0) || 0;
            const status = order.status ? order.status.charAt(0).toUpperCase() + order.status.slice(1) : 'Processing';
            const date = order.created_at ? formatDate(order.created_at) : 'Unknown Date';
            // Fallback for order ID display (first 8 chars of UUID if order_number is null)
            const displayId = order.order_number || order.id.split('-')[0].toUpperCase();

            return (
              <Link 
                key={order.id} 
                href={`/account/orders/${order.id}`}
                className="order-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '24px',
                  border: '1px solid var(--border-color)',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
              >
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 600, color: 'var(--ember)', marginBottom: '4px' }}>
                    Order #{displayId}
                  </p>
                  <p className="label-caps" style={{ fontSize: '10px', color: 'var(--muted)' }}>
                    {date} • {itemCount} Items
                  </p>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 500, color: 'var(--ember)' }}>
                      ₹{order.total_amount?.toFixed(2) || '0.00'}
                    </p>
                    <p className="label-caps" style={{ 
                      fontSize: '10px', 
                      fontWeight: 600, 
                      marginTop: '4px',
                      color: status.toLowerCase() === 'delivered' ? 'var(--success)' : 'var(--gold-dark)'
                    }}>
                      {status}
                    </p>
                  </div>
                  <ChevronRight size={20} className="chevron-icon" style={{ color: 'var(--muted)', transition: 'color 0.2s ease' }} />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <Package size={48} color="var(--muted)" style={{ margin: '0 auto 24px', opacity: 0.5 }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '8px' }}>No orders yet</h3>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '32px' }}>You haven't placed any orders with us yet.</p>
          <Link href="/products" className="btn btn-gold label-caps" style={{ padding: '16px 40px' }}>
            Start Shopping
          </Link>
        </div>
      )}

      <style>{`
        .order-card {
          flex-direction: row;
        }
        .order-card:hover {
          border-color: var(--gold) !important;
        }
        .order-card:hover .chevron-icon {
          color: var(--gold-dark) !important;
        }
        @media (max-width: 600px) {
          .order-card {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 16px;
          }
          .order-card > div:last-child {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
}

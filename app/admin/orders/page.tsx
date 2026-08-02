'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Eye, ArrowRight } from 'lucide-react';
import { ORDER_STATUS_LABELS, OrderStatus, Order } from '@/types/order';
import Badge from '@/components/ui/Badge';
import { createClient } from '@/lib/supabase/client';

// One-way pipeline: each status maps to the ONLY valid next status
const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'paid',
  paid: 'packed',
  packed: 'shipped',
  shipped: 'delivered',
};

// Which statuses allow cancellation
const CAN_CANCEL: OrderStatus[] = ['pending', 'paid'];
// Which statuses allow return
const CAN_RETURN: OrderStatus[] = ['delivered'];

const getBadgeVariant = (status: string) => {
  switch (status) {
    case 'pending': return 'gold';
    case 'paid': return 'success';
    case 'packed': return 'gold';
    case 'shipped': return 'outline';
    case 'delivered': return 'success';
    case 'cancelled': return 'error';
    case 'returned': return 'error';
    default: return 'outline';
  }
};

const STATUS_BUTTON_LABELS: Partial<Record<OrderStatus, string>> = {
  pending: 'Mark as Payment Confirmed',
  paid: 'Mark as Packed',
  packed: 'Book Shipment',
  shipped: 'Mark as Delivered',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [labelLoading, setLabelLoading] = useState<string | null>(null);

  const STATUS_FILTERS: OrderStatus[] = ['pending', 'paid', 'packed', 'shipped', 'delivered', 'returned', 'cancelled'];

  useEffect(() => {
    setMounted(true);
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product:products(*))')
      .order('created_at', { ascending: false });
      
    if (data && !error) setOrders(data);
    setLoading(false);
  };

  const updateStatus = async (orderId: string, newStatus: OrderStatus) => {
    setUpdating(orderId + newStatus);
    const supabase = createClient();
    
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);
      
    if (error) {
      alert('Failed to update order status');
      fetchOrders();
    }
    setUpdating(null);
  };

  const handleBookShipment = async (orderId: string) => {
    setUpdating(orderId + 'book');
    try {
      const res = await fetch('/api/shiprocket/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'shipped', tracking_number: data.tracking_number } : o));
        alert('Shipment Booked! Tracking Number: ' + data.tracking_number);
      } else {
        alert('Failed to book shipment: ' + (data.error || 'Unknown error'));
      }
    } catch (e) {
      console.error(e);
      alert('Network error while booking shipment.');
    }
    setUpdating(null);
  };

  const handlePrintLabel = async (orderId: string) => {
    setLabelLoading(orderId);
    try {
      const res = await fetch('/api/shiprocket/label', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      });
      const data = await res.json();
      
      if (res.ok && data.success && data.label_url) {
        window.open(data.label_url, '_blank');
      } else {
        alert('Failed to generate label: ' + (data.error || 'Unknown error'));
      }
    } catch (e) {
      console.error(e);
      alert('Network error while generating label.');
    }
    setLabelLoading(null);
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  if (!mounted) return null;

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '80px' }}>
      <div className="container-wide" style={{ paddingTop: '64px' }}>
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '32px', marginBottom: '48px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--ember)', marginBottom: '8px' }}>
            Orders
          </h1>
          <p className="label-caps" style={{ color: 'var(--muted)' }}>{orders.length} total orders</p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {['all', ...STATUS_FILTERS].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className="label-caps"
              style={{
                padding: '12px 24px',
                cursor: 'pointer',
                border: filter === s ? '1px solid var(--ember)' : '1px solid var(--border-color)',
                background: filter === s ? 'var(--ember)' : 'var(--white)',
                color: filter === s ? 'var(--gold)' : 'var(--muted)',
              }}
            >
              {s === 'all' ? 'All Orders' : ORDER_STATUS_LABELS[s as OrderStatus]}
            </button>
          ))}
        </div>

        <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'var(--cream-high)', borderBottom: '1px solid var(--border-color)' }}>
              <tr>
                {['Order', 'Date', 'Customer', 'Amount', 'Payment', 'Status', 'Next Action', 'View'].map(h => (
                  <th key={h} className="label-caps" style={{ padding: '16px 24px', color: 'var(--muted)', fontSize: '10px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => {
                const orderNum = order.order_number || `HOL-${order.id.split('-')[0].toUpperCase()}`;
                const amount = order.total_amount ? order.total_amount : (order.amount / 100);
                const addr = order.shipping_address || {};
                const currentStatus = order.status as OrderStatus;
                const nextStatus = NEXT_STATUS[currentStatus];
                const isTerminal = ['delivered', 'cancelled', 'returned'].includes(currentStatus);
                const isUpdating = updating?.startsWith(order.id);

                return (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '24px', fontSize: '14px', fontWeight: 600, color: 'var(--ember)' }}>
                      <Link href={`/admin/orders/${order.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {orderNum}
                      </Link>
                    </td>
                    <td className="label-caps" style={{ padding: '24px', fontSize: '10px', color: 'var(--muted)' }} suppressHydrationWarning>
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '24px', fontSize: '14px', color: 'var(--ember)' }}>{addr.full_name || 'Guest'}</td>
                    <td style={{ padding: '24px', fontSize: '14px', fontWeight: 600, color: 'var(--ember)' }}>₹{Number(amount).toFixed(0)}</td>
                    <td style={{ padding: '24px' }}>
                      <Badge variant={getBadgeVariant(order.payment_status || 'paid')}>{order.payment_status || 'paid'}</Badge>
                    </td>
                    <td style={{ padding: '24px' }}>
                      <Badge variant={getBadgeVariant(currentStatus)}>{ORDER_STATUS_LABELS[currentStatus] || currentStatus}</Badge>
                    </td>
                    <td style={{ padding: '24px', minWidth: '220px' }}>
                      {isTerminal ? (
                        <span style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>
                          {currentStatus === 'delivered' ? 'Order complete' : `Order ${currentStatus}`}
                        </span>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {nextStatus && STATUS_BUTTON_LABELS[currentStatus] && (
                            <button
                              onClick={() => {
                                if (currentStatus === 'packed') {
                                  handleBookShipment(order.id);
                                } else {
                                  updateStatus(order.id, nextStatus);
                                }
                              }}
                              disabled={!!isUpdating}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 14px',
                                background: 'var(--ember)',
                                color: 'var(--cream)',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '11px',
                                fontWeight: 600,
                                cursor: isUpdating ? 'not-allowed' : 'pointer',
                                opacity: isUpdating ? 0.6 : 1,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              <ArrowRight size={12} />
                              {STATUS_BUTTON_LABELS[currentStatus]}
                            </button>
                          )}

                          {['shipped', 'delivered'].includes(currentStatus) && order.shiprocket_order_id && (
                            <button
                              onClick={() => handlePrintLabel(order.id)}
                              disabled={labelLoading === order.id}
                              style={{
                                padding: '6px 14px',
                                background: 'transparent',
                                color: 'var(--ember)',
                                border: '1px solid var(--ember)',
                                borderRadius: '6px',
                                fontSize: '11px',
                                fontWeight: 600,
                                cursor: labelLoading === order.id ? 'not-allowed' : 'pointer',
                              }}
                            >
                              {labelLoading === order.id ? 'Loading...' : 'Print Label'}
                            </button>
                          )}
                          {CAN_CANCEL.includes(currentStatus) && (
                            <button
                              onClick={() => { if (confirm('Cancel this order?')) updateStatus(order.id, 'cancelled'); }}
                              disabled={!!isUpdating}
                              style={{
                                padding: '6px 14px',
                                background: 'transparent',
                                color: '#dc2626',
                                border: '1px solid #fecaca',
                                borderRadius: '6px',
                                fontSize: '11px',
                                fontWeight: 500,
                                cursor: isUpdating ? 'not-allowed' : 'pointer',
                              }}
                            >
                              Cancel Order
                            </button>
                          )}
                          {CAN_RETURN.includes(currentStatus) && (
                            <button
                              onClick={() => { if (confirm('Mark as returned?')) updateStatus(order.id, 'returned'); }}
                              disabled={!!isUpdating}
                              style={{
                                padding: '6px 14px',
                                background: 'transparent',
                                color: '#7c3aed',
                                border: '1px solid #ddd6fe',
                                borderRadius: '6px',
                                fontSize: '11px',
                                fontWeight: 500,
                                cursor: isUpdating ? 'not-allowed' : 'pointer',
                              }}
                            >
                              Mark Returned
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '24px' }}>
                      <Link href={`/admin/orders/${order.id}`} style={{ color: 'var(--gold-dark)', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: 600 }}>
                        <Eye size={18} /> View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="label-caps" style={{ textAlign: 'center', padding: '64px', color: 'var(--muted)' }}>No orders found for this filter.</div>
          )}
        </div>
      </div>
    </div>
  );
}

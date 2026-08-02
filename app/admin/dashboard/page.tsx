'use client';
import { useState, useEffect } from 'react';
import { ShoppingBag, Users, Package, TrendingUp, AlertTriangle, ArrowUp, Eye } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { ORDER_STATUS_LABELS } from '@/types/order';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { formatPrice } from '@/lib/utils';

const getBadgeVariant = (status: string) => {
  switch (status) {
    case 'pending': return 'gold';
    case 'processing': return 'gold';
    case 'shipped': return 'outline';
    case 'delivered': return 'success';
    case 'cancelled': return 'error';
    case 'paid': return 'success';
    case 'failed': return 'error';
    default: return 'outline';
  }
};

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState({
    revenue: 0,
    ordersToday: 0,
    totalCustomers: 0,
    lowStockCount: 0
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState<{ month: string; revenue: number }[]>([
    { month: 'Jan', revenue: 0 }, { month: 'Feb', revenue: 0 },
    { month: 'Mar', revenue: 0 }, { month: 'Apr', revenue: 0 },
    { month: 'May', revenue: 0 }, { month: 'Jun', revenue: 0 },
  ]);

  const supabase = createClient();

  useEffect(() => {
    async function fetchDashboardData() {
      // Fetch Orders
      const { data: orders } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      
      // Fetch Profiles (Customers)
      const { data: profiles } = await supabase.from('profiles').select('id');
      
      // Fetch Products
      const { data: products } = await supabase.from('products').select('*');

      if (orders && products && profiles) {
        // Calculate Metrics
        const totalRev = orders.reduce((acc, order) => acc + Number(order.total_amount || 0), 0);
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const ordersToday = orders.filter(o => new Date(o.created_at) >= today).length;

        const lowStock = products.filter(p => p.stock <= 7).sort((a, b) => a.stock - b.stock);

        // Calculate Revenue Chart Data (Last 6 months)
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentMonth = new Date().getMonth();
        const past6Months = Array.from({ length: 6 }, (_, i) => {
          const d = new Date();
          d.setMonth(currentMonth - 5 + i);
          return { month: monthNames[d.getMonth()], year: d.getFullYear(), revenue: 0 };
        });

        orders.forEach(order => {
          if (order.status !== 'cancelled' && order.status !== 'failed') {
            const date = new Date(order.created_at);
            const m = monthNames[date.getMonth()];
            const y = date.getFullYear();
            const slot = past6Months.find(s => s.month === m && s.year === y);
            if (slot) {
              slot.revenue += Number(order.total_amount || 0);
            }
          }
        });

        setChartData(past6Months.map(s => ({ month: s.month, revenue: s.revenue })));

        setMetrics({
          revenue: totalRev,
          ordersToday: ordersToday,
          totalCustomers: profiles.length,
          lowStockCount: lowStock.filter(p => p.stock <= 5).length
        });

        setRecentOrders(orders.slice(0, 5));
        setLowStockProducts(lowStock);
      }
      setLoading(false);
    }
    fetchDashboardData();
  }, []);

  const KPI_CARDS = [
    { label: 'Total Revenue', value: `₹${formatPrice(metrics.revenue)}`, change: '+0%', icon: TrendingUp, color: 'var(--gold-dark)', bg: 'var(--cream-high)' },
    { label: 'Orders Today', value: String(metrics.ordersToday), change: '+0', icon: ShoppingBag, color: 'var(--ember)', bg: 'var(--cream-high)' },
    { label: 'Total Customers', value: String(metrics.totalCustomers), change: '+0', icon: Users, color: 'var(--ember)', bg: 'var(--cream-high)' },
    { label: 'Low Stock Items', value: String(metrics.lowStockCount), change: 'Alert', icon: AlertTriangle, color: 'var(--error)', bg: '#ffdad6' },
  ];

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '80px' }}>
      <div className="container-wide" style={{ paddingTop: '64px' }}>
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '32px', marginBottom: '48px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--ember)', marginBottom: '8px' }}>
            Dashboard
          </h1>
          <p className="label-caps" style={{ color: 'var(--muted)' }}>Welcome back to the atelier.</p>
        </div>

        {/* KPI Cards */}
        <div
          className="kpi-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            marginBottom: '48px',
          }}
        >
          {KPI_CARDS.map((kpi) => (
            <div key={kpi.label} style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                <div style={{ width: '48px', height: '48px', background: kpi.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                  <kpi.icon size={20} color={kpi.color} strokeWidth={1.5} />
                </div>
                <span className="label-caps" style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--cream-high)', padding: '4px 8px', color: 'var(--ember)', fontSize: '10px' }}>
                  <ArrowUp size={12} strokeWidth={2} /> {kpi.change}
                </span>
              </div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginBottom: '8px' }}>
                {loading ? '...' : kpi.value}
              </p>
              <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px' }}>
                {kpi.label}
              </p>
            </div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px', marginBottom: '48px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '32px' }}>
            Revenue Analytics
          </h2>
          <div style={{ height: '280px' }}>
            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--muted)' }}>Loading...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} dy={10} />
                  <YAxis tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} dx={-10} />
                  <Tooltip 
                    formatter={(v: any) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']} 
                    contentStyle={{ border: '1px solid var(--border-color)', borderRadius: '0px', fontSize: '12px', background: 'var(--white)' }} 
                  />
                  <Line type="monotone" dataKey="revenue" stroke="var(--gold-dark)" strokeWidth={3} dot={{ fill: 'var(--white)', stroke: 'var(--gold-dark)', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: 'var(--gold-dark)' }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent Orders + Low Stock */}
        <div
          className="bottom-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '32px',
          }}
        >
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', borderBottom: '1px solid var(--border-color)', background: 'var(--cream-high)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)' }}>Recent Orders</h2>
              <Link href="/admin/orders" className="label-caps" style={{ color: 'var(--gold-dark)' }}>
                View All
              </Link>
            </div>
            <div>
              {loading ? (
                <div style={{ padding: '24px', color: 'var(--muted)' }}>Loading...</div>
              ) : recentOrders.length === 0 ? (
                <div style={{ padding: '24px', color: 'var(--muted)' }}>No orders yet.</div>
              ) : (
                recentOrders.map((order) => (
                  <div key={order.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ember)' }}>{order.order_number}</p>
                      <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginTop: '4px' }}>
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant={getBadgeVariant(order.order_status)}>
                      {ORDER_STATUS_LABELS[order.order_status as keyof typeof ORDER_STATUS_LABELS] || order.order_status}
                    </Badge>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ember)' }}>₹{formatPrice(order.amount)}</span>
                    <button style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}>
                      <Eye size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', background: 'var(--cream-high)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={18} color="var(--error)" strokeWidth={1.5} /> Inventory Alerts
              </h2>
            </div>
            <div>
              {loading ? (
                <div style={{ padding: '24px', color: 'var(--muted)' }}>Loading...</div>
              ) : lowStockProducts.length === 0 ? (
                <div style={{ padding: '24px', color: 'var(--muted)' }}>Inventory levels are healthy.</div>
              ) : (
                lowStockProducts.map((p) => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--ember)' }}>{p.name}</p>
                    <span className="label-caps" style={{ padding: '4px 8px', background: p.stock <= 5 ? '#ffdad6' : '#fff3cd', color: p.stock <= 5 ? 'var(--error)' : '#856404', fontSize: '10px' }}>
                      {p.stock} left
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .kpi-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .bottom-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .kpi-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

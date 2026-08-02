import Link from 'next/link';
import { Package, Heart, MapPin } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function AccountDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Extract name from user metadata
  const fullName = user.user_metadata?.full_name || '';
  const nameParts = fullName.split(' ');
  const firstName = nameParts[0] || 'Guest';
  const lastName = nameParts.slice(1).join(' ') || '';

  // Try to fetch counts (fallback to 0 if tables don't exist yet)
  let ordersCount = 0;
  let wishlistCount = 0;

  try {
    const { count: fetchedOrders } = await supabase
      .from('orders')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id);
    if (fetchedOrders) ordersCount = fetchedOrders;
  } catch (err) {
    // ignore
  }

  try {
    const { count: fetchedWishlist } = await supabase
      .from('wishlist')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id);
    if (fetchedWishlist) wishlistCount = fetchedWishlist;
  } catch (err) {
    // ignore
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
      
      {/* Overview */}
      <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginBottom: '32px' }}>Overview</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          <Link href="/account/orders" className="dashboard-card" style={{ padding: '32px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'all 0.2s ease', background: 'var(--cream-high)' }}>
            <Package size={24} color="var(--gold-dark)" style={{ marginBottom: '16px' }} className="icon-scale" />
            <h3 className="label-caps" style={{ color: 'var(--ember)', fontWeight: 600 }}>Recent Orders</h3>
            <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '8px' }}>
              {ordersCount || 0} total
            </p>
          </Link>
          <Link href="/account/wishlist" className="dashboard-card" style={{ padding: '32px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'all 0.2s ease', background: 'var(--cream-high)' }}>
            <Heart size={24} color="var(--gold-dark)" style={{ marginBottom: '16px' }} className="icon-scale" />
            <h3 className="label-caps" style={{ color: 'var(--ember)', fontWeight: 600 }}>Wishlist</h3>
            <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '8px' }}>
              {wishlistCount || 0} saved items
            </p>
          </Link>
          <Link href="/account/addresses" className="dashboard-card" style={{ padding: '32px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'all 0.2s ease', background: 'var(--cream-high)' }}>
            <MapPin size={24} color="var(--gold-dark)" style={{ marginBottom: '16px' }} className="icon-scale" />
            <h3 className="label-caps" style={{ color: 'var(--ember)', fontWeight: 600 }}>Addresses</h3>
            <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '8px' }}>Manage addresses</p>
          </Link>
        </div>
      </div>

      {/* Profile Details */}
      <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Profile Details</h2>
          <button suppressHydrationWarning className="label-caps hover-gold" style={{ color: 'var(--gold-dark)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s ease' }}>
            Edit
          </button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="responsive-2col">
            <div>
              <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginBottom: '4px' }}>First Name</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--ember)', fontWeight: 500 }}>
                {firstName}
              </p>
            </div>
            <div>
              <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginBottom: '4px' }}>Last Name</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--ember)', fontWeight: 500 }}>
                {lastName || '-'}
              </p>
            </div>
          </div>
          <div>
            <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginBottom: '4px' }}>Email Address</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--ember)', fontWeight: 500 }}>
              {user.email}
            </p>
          </div>
          <div>
            <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginBottom: '4px' }}>Password</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--ember)', fontWeight: 500 }}>••••••••</p>
            <Link href="/reset-password" className="label-caps hover-gold" style={{ display: 'inline-block', marginTop: '12px', color: 'var(--gold-dark)', transition: 'color 0.2s ease' }}>
              Change Password
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-card:hover {
          border-color: var(--gold) !important;
        }
        .dashboard-card:hover .icon-scale {
          transform: scale(1.1);
          transition: transform 0.2s ease;
        }
        .icon-scale {
          transition: transform 0.2s ease;
        }
        .hover-gold:hover {
          color: var(--ember) !important;
        }
        @media (max-width: 500px) {
          .responsive-2col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

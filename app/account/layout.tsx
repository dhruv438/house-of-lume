'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { User, Package, Heart, MapPin, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const NAV_ITEMS = [
  { name: 'Dashboard', href: '/account', icon: User },
  { name: 'Order History', href: '/account/orders', icon: Package },
  { name: 'Wishlist', href: '/account/wishlist', icon: Heart },
  { name: 'Addresses', href: '/account/addresses', icon: MapPin },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.user_metadata?.full_name) {
        setUserName(user.user_metadata.full_name.split(' ')[0]);
      } else {
        setUserName('there');
      }
    };
    fetchUser();
  }, [supabase]);

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      <div className="container-wide" style={{ paddingTop: '120px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '64px', borderBottom: '1px solid var(--border-color)', paddingBottom: '32px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--ember)', marginBottom: '8px' }}>
            My Account
          </h1>
          <p className="label-caps" style={{ color: 'var(--muted)' }}>
            Welcome back, {userName || '...'}.
          </p>
        </div>

        <div className="account-layout" style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '64px' }}>
          
          {/* Sidebar Navigation */}
          <aside>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                // Ensure /account exactly matches, not catching all children for the dashboard highlight
                const isDashboard = item.href === '/account';
                const actuallyActive = isDashboard ? pathname === '/account' : isActive;

                return (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    className="label-caps"
                    style={{
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '16px', 
                      padding: '16px', 
                      transition: 'all 0.2s ease',
                      background: actuallyActive ? 'var(--cream-high)' : 'transparent',
                      color: actuallyActive ? 'var(--gold-dark)' : 'var(--muted)',
                      border: actuallyActive ? '1px solid var(--border-color)' : '1px solid transparent',
                    }}
                  >
                    <item.icon size={16} />
                    {item.name}
                  </Link>
                );
              })}
              
              <button 
                suppressHydrationWarning
                onClick={handleSignOut}
                className="label-caps hover-red"
                style={{ 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px', 
                  padding: '16px', 
                  color: 'var(--error)', 
                  background: 'transparent', 
                  border: 'none', 
                  cursor: 'pointer',
                  marginTop: '32px'
                }}
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </nav>
          </aside>

          {/* Main Content Area */}
          <main>
            {children}
          </main>

        </div>
      </div>
      
      <style>{`
        .hover-red:hover {
          background: #ffdad6 !important;
        }
        @media (max-width: 900px) {
          .account-layout {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}

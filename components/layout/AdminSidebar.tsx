'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart2,
  Settings,
  Users,
  Layout,
  Layers,
  LogOut,
  Mail,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard',  href: '/admin',          icon: LayoutDashboard },
  { label: 'Orders',     href: '/admin/orders',    icon: ShoppingCart },
  { label: 'Products',   href: '/admin/products',  icon: Package },
  { label: 'Categories', href: '/admin/categories',icon: Layers },
  { label: 'Customers',  href: '/admin/customers', icon: Users },
  { label: 'Messages',   href: '/admin/messages',  icon: Mail },
  { label: 'Storefront', href: '/admin/storefront',icon: Layout },
  { label: 'Reports',    href: '/admin/reports',   icon: BarChart2 },
  { label: 'Settings',   href: '/admin/settings',  icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="admin-sidebar"
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '0',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '28px 24px 20px',
          borderBottom: '1px solid rgba(255,248,243,0.08)',
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            color: 'var(--cream)',
            fontWeight: 400,
            letterSpacing: '-0.01em',
            display: 'block',
          }}
        >
          House of Lume
        </Link>
        <span
          className="label-caps"
          style={{
            color: 'var(--gold)',
            fontSize: '9px',
            letterSpacing: '0.16em',
            marginTop: '4px',
            display: 'block',
          }}
        >
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 0' }}>
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/admin' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '11px 24px',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--gold-light)' : 'rgba(255,248,243,0.5)',
                background: isActive ? 'rgba(201,168,76,0.1)' : 'transparent',
                borderLeft: isActive ? '2px solid var(--gold)' : '2px solid transparent',
                transition: 'color 0.15s, background 0.15s',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'rgba(255,248,243,0.8)';
                  e.currentTarget.style.background = 'rgba(255,248,243,0.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'rgba(255,248,243,0.5)';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              <Icon size={16} strokeWidth={1.5} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255,248,243,0.08)' }}>
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '12px',
            color: 'rgba(255,248,243,0.35)',
            letterSpacing: '0.04em',
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,248,243,0.7)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,248,243,0.35)')}
        >
          <LogOut size={14} />
          Back to Store
        </Link>
      </div>
    </aside>
  );
}

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, Menu, X, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { createClient } from '@/lib/supabase/client';
import NavBar, { IMenu } from '@/components/ui/navbar';

const NAV_LINKS = [
  { href: '/products', label: 'Shop' },
  { href: '/categories', label: 'Collections' },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];

const initialMenus: IMenu[] = [
  { 
    id: 1, 
    title: 'Shop', 
    url: '/products', 
    dropdown: true,
    items: [
      { id: 11, title: 'All Products', url: '/products' },
      { id: 12, title: 'New Arrivals', url: '/products?sort=new' },
      { id: 13, title: 'Best Sellers', url: '/products?sort=popular' },
    ]
  },
  { 
    id: 2, 
    title: 'Collections', 
    url: '/categories', 
    dropdown: true,
    items: [] // Will be populated dynamically
  },
  { id: 3, title: 'Our Story', url: '/about', dropdown: false },
  { id: 4, title: 'Contact', url: '/contact', dropdown: false },
];

export default function Navbar() {
  const pathname = usePathname();
  const { getTotalItems, openDrawer } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [menus, setMenus] = useState<IMenu[]>(initialMenus);
  const totalItems = mounted ? getTotalItems() : 0;

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check auth session
    const supabase = createClient();
    
    // Auth session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

      // Fetch dynamic categories for Collections dropdown
      supabase.from('categories').select('*').order('name').then(({ data }) => {
        if (data && data.length > 0) {
          setMenus(prev => {
            const newMenus = [...prev];
            const collectionMenu = newMenus.find(m => m.id === 2);
            if (collectionMenu) {
              collectionMenu.items = data.map((cat, index) => ({
                id: Number(`2${index}`),
                title: cat.name,
                url: `/products?category=${cat.slug}`
              }));
            }
            return newMenus;
          });
        }
      });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        useWishlist.getState().syncWithSupabase();
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    window.location.href = '/login';
  };

  // Don't render navbar in admin routes
  if (pathname?.startsWith('/admin')) return null;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        transition: 'all 0.5s ease',
        background: scrolled ? 'rgba(252, 250, 248, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
      }}
    >
      <div 
        className="container-wide" 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          paddingTop: '16px', 
          paddingBottom: '16px',
          position: 'relative'
        }}
      >

        {/* Left Navigation (Desktop) */}
        <div 
          className="hide-mobile"
          style={{
            color: scrolled || pathname !== '/' ? 'var(--ember)' : 'var(--cream)',
            transition: 'color 0.3s ease'
          }}
        >
          <NavBar list={menus} />
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="show-mobile hover-gold"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: scrolled || pathname !== '/' ? 'var(--ember)' : 'var(--cream)' }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Brand Logo (Centered) */}
        <div style={{ 
          position: 'absolute', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          textAlign: 'center', 
          pointerEvents: 'none',
          opacity: 1,
          transition: 'opacity 0.4s ease-in-out'
        }}>
          <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.2rem, 5vw, 1.75rem)', color: scrolled || pathname !== '/' ? 'var(--ember)' : 'var(--cream)', letterSpacing: '0.05em', pointerEvents: 'auto', whiteSpace: 'nowrap' }}>
            House of Lume
          </Link>
        </div>

        {/* Trailing Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', color: scrolled || pathname !== '/' ? 'var(--ember)' : 'var(--cream)' }}>
          {user && (
            <Link
              href="/admin"
              aria-label="Admin Dashboard"
              className="hide-mobile hover-gold"
              style={{ transition: 'color 0.3s ease', display: 'flex', alignItems: 'center' }}
              title="Admin Dashboard"
            >
              <Shield size={20} strokeWidth={1.5} />
            </Link>
          )}
          <Link
            href="/account"
            aria-label="Account"
            className="hide-mobile hover-gold"
            style={{ transition: 'color 0.3s ease' }}
          >
            <User size={20} strokeWidth={1.5} />
          </Link>
          <Link
            href="/cart"
            aria-label="Shopping Bag"
            className="hover-gold"
            style={{ position: 'relative', color: 'inherit', transition: 'color 0.3s ease', display: 'flex', alignItems: 'center' }}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span style={{ 
                position: 'absolute', 
                top: '-4px', 
                right: '-8px', 
                width: '16px', 
                height: '16px', 
                background: 'var(--gold)', 
                color: 'var(--ember)', 
                fontSize: '10px', 
                fontWeight: 'bold', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ 
              background: 'var(--cream)', 
              borderTop: '1px solid var(--border-color)',
              overflow: 'hidden'
            }}
            className="show-mobile"
          >
            <nav style={{ display: 'flex', flexDirection: 'column', padding: '24px var(--space-6)' }}>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="label-caps hover-gold"
                  style={{
                    color: 'var(--ember)',
                    padding: '16px 0',
                    borderBottom: '1px solid var(--border-color)'
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link 
                href="/login" 
                onClick={() => setMobileOpen(false)} 
                className="label-caps hover-gold"
                style={{
                  color: 'var(--ember)',
                  padding: '16px 0'
                }}
              >
                My Account
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .hover-gold:hover { color: var(--gold-dark) !important; }
        .show-mobile { display: none; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: block; }
        }
      `}</style>
    </motion.header>
  );
}

'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { usePathname } from 'next/navigation';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <main id="main-content">{children}</main>;
  }

  const isCart = pathname === '/cart';
  const isAuth = pathname === '/login' || pathname === '/register';

  return (
    <>
      {!isCart && !isAuth && <Navbar />}
      <main id="main-content" style={{ minHeight: '60vh' }} key={pathname}>
        {children}
      </main>
      {!isAuth && <Footer />}
    </>
  );
}

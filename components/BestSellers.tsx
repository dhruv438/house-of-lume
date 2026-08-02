'use client';

import { useState } from 'react';
import { ProductCard } from "@/components/ui/cards-1";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function BestSellers({ products }: { products?: any[] }) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!products || products.length === 0) {
    return null;
  }

  const handleSave = (title: string) => {
    setToastMessage(`Added ${title} to your cart!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <section className="section" style={{ background: 'var(--white)' }}>
      <div className="container-wide">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)' }}>
              Best Sellers
            </h2>
          </div>
          <Link 
            href="/products" 
            className="group flex items-center gap-2 text-sm font-medium transition-colors"
            style={{ color: 'var(--ember)', textDecoration: 'none' }}
          >
            <span style={{ borderBottom: '1px solid transparent' }} className="transition-all group-hover:border-black">View all</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Responsive grid layout matching demo */}
        <div className="mobile-scroll-container grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.slice(0, 6).map((product) => (
            <ProductCard
              key={product.id || product.title}
              title={product.name || product.title}
              price={product.price}
              imageUrl={product.image || product.images?.[0] || product.imageUrl || '/placeholder.png'}
              href={`/product/${product.slug}`}
              onSave={() => handleSave(product.name || product.title)}
              product={product}
            />
          ))}
        </div>
      </div>

      {/* Cart Toast Notification */}
      {toastMessage && (
        <div className="toast animate-fade-in-up flex items-center justify-between shadow-lg" style={{ minWidth: '300px' }}>
          <span>{toastMessage}</span>
          <Link href="/products" className="text-xs underline ml-4" style={{ color: 'var(--gold-light)' }}>View Cart</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-scroll-container {
            display: flex !important;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            padding-bottom: 20px;
            margin-right: -20px; /* offset container padding */
            padding-right: 20px;
          }
          .mobile-scroll-container > div {
            flex: 0 0 calc(50% - 12px);
            scroll-snap-align: start;
          }
          .mobile-scroll-container::-webkit-scrollbar {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

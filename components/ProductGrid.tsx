'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/cards-1';
import { Product } from '@/types/product';
import { useState } from 'react';

interface ProductGridProps {
  title?: string;
  products: Product[];
  viewAllHref?: string;
  columns?: 2 | 3 | 4;
  limit?: number;
  accentColor?: string;
}

export default function ProductGrid({
  title,
  products,
  viewAllHref,
  columns = 4,
  limit,
}: ProductGridProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const displayProducts = limit ? products.slice(0, limit) : products;

  const handleSave = (title: string) => {
    setToastMessage(`Added ${title} to your cart!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <div>
      {(title || viewAllHref) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '40px',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '16px',
          }}
        >
          {title && (
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.5rem',
                color: 'var(--ember)',
                fontWeight: 400,
              }}
            >
              {title}
            </h2>
          )}
          {viewAllHref && (
            <Link
              href={viewAllHref}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--gold-dark)',
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                textDecoration: 'none',
              }}
            >
              View All <ArrowRight size={14} />
            </Link>
          )}
        </div>
      )}

      <motion.div
        className={`grid-cols-${columns} mobile-scroll-container`}
        style={{
          display: 'grid',
          gap: '32px',
        }}
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {displayProducts.map((product) => (
          <motion.div key={product.id} variants={itemVars}>
            <ProductCard 
              title={product.name}
              price={product.price}
              imageUrl={product.image || product.image_url || ''}
              href={`/product/${product.slug}`}
              onSave={() => handleSave(product.name)}
              product={product}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Cart Toast Notification */}
      {toastMessage && (
        <div className="toast animate-fade-in-up flex items-center justify-between shadow-lg" style={{ minWidth: '300px' }}>
          <span>{toastMessage}</span>
          <Link href="/products" className="text-xs underline ml-4" style={{ color: 'var(--gold-light)' }}>View Cart</Link>
        </div>
      )}

      <style>{`
        .grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
        .grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
        .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
        
        @media (max-width: 1024px) {
          .grid-cols-4 { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 768px) {
          .grid-cols-4, .grid-cols-3, .grid-cols-2 { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        }
        @media (max-width: 500px) {
          .grid-cols-4, .grid-cols-3, .grid-cols-2 { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        }
        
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
    </div>
  );
}

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const [adding, setAdding] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isWishlisted = mounted ? isInWishlist(product.id) : false;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (adding) return;
    setAdding(true);
    addItem(product, 1);
    setTimeout(() => setAdding(false), 800);
  };

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <article 
      style={{ 
        position: 'relative', 
        background: '#fff', 
        border: '1px solid #f0f0f0',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'box-shadow 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
    >
      
      {/* Top Bar (Badges) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '16px', display: 'flex', justifyContent: 'space-between', zIndex: 10, pointerEvents: 'none' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {discountPct && (
            <span style={{ background: '#b48a66', color: '#fff', fontSize: '10px', fontWeight: 600, padding: '2px 8px', letterSpacing: '0.05em' }}>
              Sale
            </span>
          )}
          {product.isNew && !discountPct && (
            <span style={{ background: '#b48a66', color: '#fff', fontSize: '10px', fontWeight: 600, padding: '2px 8px', letterSpacing: '0.05em' }}>
              New
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleItem(product);
          }}
          style={{
            pointerEvents: 'auto',
            background: 'rgba(255, 255, 255, 0.8)',
            border: 'none',
            backdropFilter: 'blur(4px)',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            color: isWishlisted ? 'var(--gold-dark)' : 'var(--muted)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={isWishlisted ? 0 : 2} />
        </button>
      </div>

      {/* Image */}
      <Link href={`/product/${product.slug}`} style={{ display: 'block' }}>
        <div style={{ position: 'relative', aspectRatio: '1/1', width: '100%', margin: '0 auto', background: '#f8f8f8' }}>
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={priority}
              style={{ objectFit: 'contain' }}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (!target.src.includes('product-1.png')) {
                  target.srcset = '';
                  target.src = '/product-1.png';
                }
              }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2rem' }}>🕯️</span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div style={{ padding: '16px', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3 className="product-title" style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '13px', 
            fontWeight: 700, 
            textTransform: 'uppercase', 
            letterSpacing: '0.05em', 
            marginBottom: '8px',
            color: '#333'
          }}>
            {product.name}
          </h3>
        </Link>
        <div style={{ color: '#b48a66', fontSize: '14px', fontWeight: 600 }}>
          ₹ {product.price.toFixed(2)}
          {product.originalPrice && product.originalPrice > product.price && (
            <span style={{ color: '#999', textDecoration: 'line-through', fontSize: '12px', marginLeft: '8px', fontWeight: 400 }}>
              ₹ {product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div style={{ display: 'flex', borderTop: '1px solid #f0f0f0' }}>
        <button
          onClick={handleAddToCart}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px 0',
            background: 'none',
            border: 'none',
            color: adding ? '#b48a66' : '#999',
            cursor: 'pointer',
            transition: 'color 0.2s, background 0.2s'
          }}
          onMouseEnter={(e) => { 
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.background = '#b48a66';
          }}
          onMouseLeave={(e) => { 
            e.currentTarget.style.color = adding ? '#b48a66' : '#999';
            e.currentTarget.style.background = 'none';
          }}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart size={14} style={{ marginRight: '8px' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {adding ? 'Added' : 'Add to Cart'}
          </span>
        </button>
      </div>

    </article>
  );
}

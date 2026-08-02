'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';
import { useCart } from '@/hooks/useCart';

export default function WishlistPage() {
  const { items: wishlistItems, removeItem } = useWishlist();
  const { addItem } = useCart();

  return (
    <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px', minHeight: '600px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
        <Heart size={24} color="var(--gold-dark)" fill="var(--gold-dark)" />
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>My Wishlist</h2>
      </div>

      {wishlistItems.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '32px' }}>
          {wishlistItems.map((product) => (
            <div key={product.id} className="wishlist-card" style={{ position: 'relative', border: '1px solid var(--border-color)', padding: '16px', display: 'flex', flexDirection: 'column', transition: 'border-color 0.2s ease' }}>
              
              {/* Remove button */}
              <button 
                onClick={() => removeItem(product.id)}
                className="remove-btn" 
                style={{ position: 'absolute', top: '24px', right: '24px', zIndex: 10, background: 'rgba(255,248,243,0.9)', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '50%', color: 'var(--muted)', transition: 'all 0.2s ease' }}
                aria-label={`Remove ${product.name} from wishlist`}
              >
                <Trash2 size={16} />
              </button>

              <Link href={`/product/${product.slug}`} style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden', background: 'var(--cream-highest)', marginBottom: '24px', display: 'block' }}>
                <Image
                  src={product.images?.[0] || '/placeholder.png'}
                  alt={product.name}
                  fill
                  style={{ objectFit: 'cover', transition: 'transform 0.7s ease' }}
                  className="wishlist-img"
                />
              </Link>
              
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, textAlign: 'center' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', marginBottom: '4px' }}>
                  <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>{product.name}</Link>
                </h3>
                <p className="label-caps" style={{ fontSize: '9px', color: 'var(--muted)', marginBottom: '12px' }}>
                  {product.scentFamily}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 500, color: 'var(--ember)', marginBottom: '24px' }}>
                  ₹{product.price.toFixed(2)}
                </p>
                
                <button 
                  onClick={() => addItem(product, 1)}
                  className="btn btn-primary label-caps" 
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: 'auto', padding: '12px' }}
                >
                  <ShoppingCart size={14} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <Heart size={48} color="var(--muted)" style={{ margin: '0 auto 24px', opacity: 0.5 }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '8px' }}>Your wishlist is empty</h3>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '32px' }}>Save items you love to revisit them later.</p>
          <Link href="/products" className="btn btn-gold label-caps" style={{ padding: '16px 40px' }}>
            Discover Fragrances
          </Link>
        </div>
      )}

      <style>{`
        .wishlist-card:hover {
          border-color: var(--gold) !important;
        }
        .wishlist-card:hover .wishlist-img {
          transform: scale(1.05);
        }
        .remove-btn:hover {
          color: var(--error) !important;
          background: #ffdad6 !important;
        }
      `}</style>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  discountPct?: number | null;
  isNew?: boolean;
}

export default function ProductGallery({ images, productName, discountPct, isNew }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div>
      <div
        style={{
          position: 'relative',
          aspectRatio: '1/1',
          background: '#fff',
          marginBottom: '16px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Visual Zoom Icon Overlay (from reference) */}
        <div style={{ position: 'absolute', top: '24px', left: '24px', width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #e5e5e5', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', color: '#666', zIndex: 10, cursor: 'zoom-in' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </div>
        {images[activeImage] ? (
          <Image
            src={images[activeImage] || ''}
            alt={productName}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '4rem' }}>🕯️</div>
        )}
        
        {/* Badges */}
        <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {discountPct && <span className="badge badge-ember">Save {discountPct}%</span>}
          {isNew && <span className="badge badge-gold">New</span>}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              style={{
                position: 'relative',
                width: '80px',
                height: '100px',
                background: '#fff',
                border: activeImage === i ? '1px solid #000' : '1px solid transparent',
                opacity: activeImage === i ? 1 : 0.6,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                if (activeImage !== i) e.currentTarget.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                if (activeImage !== i) e.currentTarget.style.opacity = '0.6';
              }}
            >
              {img ? (
                <Image 
                  src={img || ''} 
                  alt={`${productName} view ${i + 1}`} 
                  fill
                  sizes="80px"
                  style={{ objectFit: 'cover' }} 
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    if (!target.src.includes('product-1.png')) {
                      target.srcset = '';
                      target.src = '/product-1.png';
                    }
                  }}
                />
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '1.5rem' }}>🕯️</div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

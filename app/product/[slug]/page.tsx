import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getProductBySlug, getProductReviews } from '@/lib/data/products';
import ProductGallery from '@/components/product/ProductGallery';
import ProductActions from '@/components/product/ProductActions';
import ProductTabs from '@/components/product/ProductTabs';
import { createClient } from '@/utils/supabase/server';


export const dynamic = 'force-dynamic';

const formatImageUrl = (url: string) => {
  if (!url) return '';
  if (url.includes('drive.google.com')) {
    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
    }
  }
  return url;
};

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const images = (product.images?.length ? product.images : [product.image || '']).map(formatImageUrl);

  // Check login status server-side
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const isLoggedIn = !!user;


  return (
    <div style={{ background: '#fff', minHeight: '100vh', color: '#000', fontFamily: 'Inter, sans-serif' }}>
      
      {/* Top Bar Navigation */}
      <div style={{ borderBottom: '1px solid #f0f0f0', padding: '16px 40px', display: 'flex', alignItems: 'center', marginTop: '60px' }}>
        <Link href="/products" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#666', textDecoration: 'none' }}>
          <ArrowLeft size={14} /> Back to shop
        </Link>
      </div>

      <div
        className="pdp-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: 'calc(100vh - 120px)' // Account for nav and top bar
        }}
      >
        {/* Left Column: Image Gallery */}
        <div style={{ borderRight: '1px solid #f0f0f0', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: '100%', maxWidth: '600px' }}>
            <ProductGallery images={images} productName={product.name} />
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div style={{ padding: '60px 80px' }}>
          
          {/* Title & Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <h1
              style={{
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                margin: 0,
                lineHeight: 1
              }}
            >
              {product.name}
            </h1>
            {product.isNew && (
              <span style={{ background: '#dcd8c0', color: '#fff', fontSize: '10px', padding: '2px 8px', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>
                New
              </span>
            )}
          </div>

          {/* Subtitle / Category */}
          <p style={{ color: '#999', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '32px' }}>
            {product.category?.name} {product.scentFamily ? `— ${product.scentFamily}` : ''}
          </p>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <span style={{ fontSize: '16px', fontWeight: 500 }}>
              ₹{product.price.toFixed(2)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span style={{ fontSize: '16px', color: '#999', textDecoration: 'line-through' }}>
                ₹{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Product Actions (Selectors & Add to Cart) */}
          <ProductActions product={product} />

          {/* Tabs */}
          <ProductTabs 
            productId={product.id}
            description={product.description} 
            approxWeight={product.approxWeight} 
            burnTime={product.burnTime} 
          />



        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .pdp-grid {
            grid-template-columns: 1fr !important;
          }
          .pdp-grid > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid #f0f0f0;
            padding: 20px !important;
          }
          .pdp-grid > div:last-child {
            padding: 32px 20px !important;
          }
        }
      `}</style>
    </div>
  );
}

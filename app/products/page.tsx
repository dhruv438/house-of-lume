import ProductCard from '@/components/product/ProductCard';
import ProductFilters from '@/components/product/ProductFilters';
import { getProducts } from '@/lib/data/products';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const category = typeof resolvedParams.category === 'string' ? resolvedParams.category : undefined;
  const sort = typeof resolvedParams.sort === 'string' ? resolvedParams.sort : undefined;
  const query = typeof resolvedParams.query === 'string' ? resolvedParams.query : undefined;
  const color = typeof resolvedParams.color === 'string' ? resolvedParams.color : undefined;
  const maxPrice = typeof resolvedParams.maxPrice === 'string' ? Number(resolvedParams.maxPrice) : undefined;

  const products = await getProducts({ categoryId: category, sort, query, color, maxPrice });

  // Fetch the background image setting
  const supabase = await createClient();
  const { data: setting } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'collection_hero_image')
    .maybeSingle();
  
  let heroImage = setting?.value;
  if (heroImage && heroImage.includes('lh3.googleusercontent.com/d/')) {
    const fileId = heroImage.split('/').pop();
    heroImage = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1920`;
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      {/* Hero Banner */}
      <section
        className="hero-banner"
        style={{
          backgroundImage: heroImage ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${heroImage}')` : 'none',
        }}
      >
        <h1
          style={{
            color: '#fff',
            fontSize: '32px',
            fontWeight: 700,
            letterSpacing: '0.05em',
            margin: '0 0 16px 0',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}
        >
          OUR COLLECTION
        </h1>
      </section>

      {/* Main Container */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 24px', display: 'flex', gap: '32px', alignItems: 'flex-start' }} id="plp-layout">
        
        {/* Content Area */}
        <div style={{ flex: 1, width: '100%', minWidth: 0 }}>
          
          {/* Top Filter Bar */}
          <ProductFilters totalResults={products.length} />

          {/* Grid */}
          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', background: '#fff', border: '1px solid #f0f0f0' }}>
              <span style={{ fontSize: '3rem' }}>🕯️</span>
              <p style={{ marginTop: '16px', color: '#999', fontSize: '14px' }}>No products found in this category.</p>
            </div>
          ) : (
            <div
              className="plp-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '32px',
              }}
            >
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {products.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '32px' }}>
              <div style={{ background: '#fff', padding: '16px', border: '1px solid #f0f0f0', display: 'flex', justifyContent: 'center', width: '100%' }}>
                <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: '#999', alignItems: 'center' }}>
                  <button style={{ background: 'none', border: 'none', color: '#999', cursor: 'pointer' }}>&larr;</button>
                  <span style={{ color: '#b48a66', borderBottom: '1px solid #b48a66', paddingBottom: '2px', fontWeight: 600 }}>01</span>
                  <span style={{ cursor: 'pointer' }}>02</span>
                  <span style={{ cursor: 'pointer' }}>03</span>
                  <span style={{ cursor: 'pointer' }}>04</span>
                  <span style={{ cursor: 'pointer' }}>05</span>
                  <button style={{ background: 'none', border: 'none', color: '#b48a66', cursor: 'pointer' }}>&rarr;</button>
                </div>
              </div>
              
              {/* Mobile Result Count (hidden on desktop) */}
              <div className="mobile-only-results" style={{ marginTop: '16px', fontSize: '12px', color: '#999' }}>
                Showing 01-{products.length} of {products.length} Result{products.length !== 1 ? 's' : ''}
              </div>
            </div>
          )}
          
        </div>
      </main>

      <style>{`
        .mobile-only-results {
          display: none;
        }
        .hero-banner {
          position: relative;
          height: 280px;
          background-color: #d3cfca;
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #fff;
          padding-top: 60px;
        }
        @media (max-width: 900px) {
          #plp-layout {
            flex-direction: column;
            gap: 32px !important;
            padding: 32px 24px !important;
            align-items: stretch !important;
          }
          .plp-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 24px !important;
          }
        }
        @media (max-width: 768px) {
          .mobile-only-results {
            display: block;
          }
          .hero-banner {
            height: 140px;
            background-size: cover;
          }
        }
        @media (max-width: 500px) {
          #plp-layout {
            padding: 0px 24px 16px 24px !important;
          }
          .plp-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}

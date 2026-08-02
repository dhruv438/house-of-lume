import { HeroSection } from '@/components/ui/hero-section-2';
import ShopByCategory from '@/components/ShopByCategory';
import ProductGrid from '@/components/ProductGrid';
import BestSellers from '@/components/BestSellers';
import { getProducts } from '@/lib/data/products';
import Link from 'next/link';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'House of Lume — Handcrafted Candles & Fragrances',
  description:
    'Discover premium handcrafted candles and fragrances. Made with natural ingredients, designed to transform your space.',
};

export default async function Home() {
  const adminSupabase = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: settings } = await adminSupabase
    .from('site_settings')
    .select('key, value')
    .in('key', ['homepage_hero_image', 'homepage_heritage_image', 'best_seller_ids', 'new_arrival_ids']);

  const settingsMap = (settings || []).reduce((acc, curr) => {
    acc[curr.key] = curr.value;
    return acc;
  }, {} as Record<string, string>);

  let heroImage = settingsMap['homepage_hero_image'];
  if (heroImage && heroImage.includes('lh3.googleusercontent.com/d/')) {
    heroImage = `https://drive.google.com/thumbnail?id=${heroImage.split('/').pop()}&sz=w1920`;
  }
  heroImage = heroImage || 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=1600&auto=format&fit=crop&q=80';

  let heritageImage = settingsMap['homepage_heritage_image'];
  if (heritageImage && heritageImage.includes('lh3.googleusercontent.com/d/')) {
    heritageImage = `https://drive.google.com/thumbnail?id=${heritageImage.split('/').pop()}&sz=w1920`;
  }
  heritageImage = heritageImage || 'https://images.unsplash.com/photo-1595180481232-a7f45778a48b?w=800&auto=format&fit=crop&q=80';
  
  const bestSellerIdsStr = settingsMap['best_seller_ids'] || '';
  const newArrivalIdsStr = settingsMap['new_arrival_ids'] || '';
  
  const bestSellerIds = bestSellerIdsStr ? bestSellerIdsStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  const newArrivalIds = newArrivalIdsStr ? newArrivalIdsStr.split(',').map(s => s.trim()).filter(Boolean) : [];

  const bestSellers = bestSellerIds.length > 0 ? await getProducts({ ids: bestSellerIds, limit: 8 }) : [];
  const newArrivals = newArrivalIds.length > 0 ? await getProducts({ ids: newArrivalIds, limit: 6 }) : [];

  return (
    <div>
      {/* Hero */}
      <HeroSection
        logo={{
          url: "/logo.jpg",
          alt: "House of Lume",
          text: "House of Lume"
        }}
        slogan="HANDCRAFTED SOY CANDLES"
        title={
          <>
            WHERE LIGHT FEELS <br /> LIKE HOME
          </>
        }
        subtitle="Discover breathtaking fragrances and elevate your space with our artisan-poured, natural soy wax candles. Each scent tells a unique story."
        callToAction={{
          text: "SHOP THE COLLECTION",
          href: "/products",
        }}
        backgroundImage={heroImage}
        contactInfo={{
          website: "houseoflume.com",
          phone: "+91-8371003484",
          address: "Paskura, Purba Medinipur, West Bengal - 721152",
        }}
      />

      {/* Marquee ticker */}
      <div
        style={{
          overflow: 'hidden',
          background: 'var(--cream-highest)',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          padding: '14px 0',
        }}
        aria-hidden="true"
      >
        <div className="marquee-track">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                fontWeight: 400,
                color: 'var(--ember)',
                letterSpacing: '0.06em',
                padding: '0 40px',
                opacity: i % 2 === 0 ? 1 : 0.3,
              }}
            >
              House of Lume
            </span>
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      <ShopByCategory />

      {/* Best Sellers */}
      <BestSellers products={bestSellers} />

      {/* Brand Heritage Banner */}
      <section
        className="section-sm"
        style={{
          background: 'var(--cream-container)',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '80px',
              alignItems: 'center',
            }}
            className="heritage-grid"
          >
            {/* Text side */}
            <div>
              <p className="section-label">Our Heritage</p>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 400,
                  color: 'var(--ember)',
                  lineHeight: 1.2,
                  marginBottom: '24px',
                }}
              >
                Handcrafted with Soul
              </h2>
              <div className="divider-gold" style={{ marginBottom: '24px' }} />
              <p
                style={{
                  fontSize: '15px',
                  lineHeight: '1.8',
                  color: 'var(--ember-muted)',
                  marginBottom: '32px',
                  maxWidth: '420px',
                }}
              >
                House of Lume is more than a candle brand. We believe in the power of
                light and scent to transform your space into a sanctuary of warmth and calm.
                Every candle is poured by hand in small batches.
              </p>
              <div
                style={{
                  display: 'flex',
                  gap: '40px',
                  paddingTop: '32px',
                  borderTop: '1px solid var(--border-color)',
                  marginBottom: '40px',
                }}
              >
                {[
                  { value: '100%', label: 'Natural Wax' },
                  { value: '50+', label: 'Private Blends' },
                  { value: '5★', label: 'Avg Rating' },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <p
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2rem',
                        fontWeight: 400,
                        color: 'var(--gold-dark)',
                        lineHeight: 1,
                        marginBottom: '4px',
                      }}
                    >
                      {value}
                    </p>
                    <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px' }}>
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn btn-outline">
                Our Story
              </Link>
            </div>

            {/* Image side — warm decorative placeholder */}
            <div
              style={{
                aspectRatio: '4/5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-color)',
                overflow: 'hidden',
              }}
            >
              <img src={heritageImage} alt="Our Heritage" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="section">
          <div className="container-wide">
            <ProductGrid
              products={newArrivals}
              title="New Arrivals"
              viewAllHref="/new-arrivals"
              columns={4}
            />
          </div>
        </section>
      )}

      {/* Fragrance Quiz CTA */}
      <section
        className="section-sm"
        style={{ background: 'var(--cream-container)', textAlign: 'center' }}
      >
        <div className="container" style={{ maxWidth: '680px' }}>
          <p className="section-label">Find Your Scent</p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              color: 'var(--ember)',
              marginBottom: '16px',
              fontWeight: 400,
            }}
          >
            Not sure where to start?
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--muted)',
              lineHeight: 1.8,
              marginBottom: '36px',
            }}
          >
            Take our 2-minute fragrance quiz and we'll match you with the perfect candle
            for your personality, mood, and home.
          </p>
          <Link href="/fragrance-quiz" className="btn btn-primary btn-lg" id="homepage-quiz-btn">
            Take the Quiz
          </Link>
        </div>
      </section>

      {/* Bundle Builder CTA */}
      <section
        className="section-sm"
        style={{ padding: '100px 20px', background: 'var(--cream)', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}
      >
        <div className="container" style={{ maxWidth: '680px' }}>
          <p className="section-label">Curate Your Collection</p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--ember)',
              marginBottom: '16px',
              fontWeight: 400,
            }}
          >
            Build Your Perfect Bundle
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--muted)',
              lineHeight: 1.8,
              marginBottom: '36px',
            }}
          >
            Mix and match your favorite handcrafted candles and diffusers. 
            Create your perfect sensory experience and save up to 15% when you curate your own set.
          </p>
          <Link href="/bundle-builder" className="btn btn-gold px-8 py-4 uppercase tracking-widest text-sm font-bold shadow-sm transition hover:shadow-md">
            Build a Bundle
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .heritage-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}

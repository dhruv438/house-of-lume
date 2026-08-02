import Image from 'next/image';

export default function BrandStoryPage() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      {/* Header */}
      <div style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>Our Heritage</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 5vw, 4.5rem)', color: 'var(--ember)', marginBottom: '32px' }}>
          The House of Lume
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto' }} />
      </div>

      <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--charcoal)', lineHeight: 1.8 }}>
          
          <p style={{ marginBottom: '48px', fontSize: '22px', textAlign: 'center', color: 'var(--ember)', lineHeight: 1.6 }}>
            "We believe that a scent is the ultimate interior design element. It is the invisible architecture of a room."
          </p>

          <p style={{ marginBottom: '32px' }}>
            Founded in 2026, House of Lume was born out of a desire to elevate the home fragrance experience. We saw a landscape dominated by artificial scents and mass-produced vessels, and sought to return to the artisan roots of candlemaking.
          </p>

          <p style={{ marginBottom: '64px' }}>
            Our journey began in Grasse, France—the historic capital of perfumery—where we collaborated with master "nez" (noses) to develop our core library of complex, multi-dimensional fragrances. From there, we partnered with historic glassblowers in Italy to create our signature heavy-bottomed vessels, designed to be kept and repurposed long after the final burn.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto 80px', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{ position: 'relative', aspectRatio: '4/5', background: 'var(--cream-high)' }}>
             <Image
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800"
              alt="Artisan candlemaking"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div style={{ position: 'relative', aspectRatio: '4/5', background: 'var(--cream-high)' }}>
             <Image
              src="https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=800"
              alt="Fragrance lab"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--charcoal)', lineHeight: 1.8 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '24px', fontWeight: 400, textAlign: 'center' }}>Our Commitment</h2>
          <p style={{ marginBottom: '32px' }}>
            Every House of Lume candle is hand-poured in small batches using a proprietary blend of soy and coconut wax. We use only 100% cotton, lead-free wicks, and our fragrance oils are vegan, cruelty-free, and devoid of parabens and phthalates. 
          </p>
          <p style={{ marginBottom: '32px', textAlign: 'center' }}>
            It is an obsession with quality that you can literally smell in the air.
          </p>
        </div>
      </div>
    </div>
  );
}

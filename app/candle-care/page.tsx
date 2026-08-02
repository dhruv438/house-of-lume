import Image from 'next/image';

export default function CandleCarePage() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      {/* Header */}
      <div style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>The Ritual</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 5vw, 4.5rem)', color: 'var(--ember)', marginBottom: '32px' }}>
          Candle Care
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto' }} />
      </div>

      <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ position: 'relative', aspectRatio: '16/9', width: '100%', marginBottom: '64px', background: 'var(--cream-high)' }}>
          <Image
            src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=1200"
            alt="Candle care ritual"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>

        <div style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--charcoal)', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '48px', fontSize: '20px', textAlign: 'center', fontStyle: 'italic', color: 'var(--muted)' }}>
            To experience the full depth of our fragrances and ensure a clean, beautiful burn every time, one must understand the delicate balance of wax, wick, and flame.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '24px', fontWeight: 400 }}>1. The First Burn</h2>
          <p style={{ marginBottom: '48px' }}>
            Perhaps the most important moment in a candle's life is its very first burn. Wax has a memory. If you extinguish the flame before the melt pool reaches the edges of the vessel, the candle will tunnel downwards in all future burns, leaving precious wax wasted on the sides. Always allow your candle to burn for 3-4 hours on the first light, ensuring the surface is completely liquid.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '24px', fontWeight: 400 }}>2. Trim Your Wick</h2>
          <p style={{ marginBottom: '48px' }}>
            Before every single lighting, the wick must be trimmed to exactly 1/4 inch. A wick that is too long will cause the flame to smoke, mushroom, and burn too hot, which burns away the fragrance oils too quickly. We recommend using a specialized wick trimmer for a precise cut that catches the debris.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '24px', fontWeight: 400 }}>3. Safe Extinguishing</h2>
          <p style={{ marginBottom: '48px' }}>
            Never blow out your candle. This creates smoke that taints the beautiful fragrance lingering in the room. Instead, use a candle snuffer to gently extinguish the flame, or use a wick dipper to push the lit wick into the melt pool and immediately straighten it back up. This coats the wick in wax, priming it for the next burn.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '24px', fontWeight: 400 }}>4. The Final Goodbye</h2>
          <p style={{ marginBottom: '48px' }}>
            It is difficult to part with a beloved fragrance, but burning a candle down to the very bottom can overheat the glass vessel and cause it to shatter. Stop burning your candle when exactly 1/2 inch of wax remains at the bottom. The vessel can then be cleaned with hot water and repurposed.
          </p>
        </div>
      </div>
    </div>
  );
}

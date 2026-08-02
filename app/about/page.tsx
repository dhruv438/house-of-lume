import Image from 'next/image';
import { Flame, Heart, Leaf, Award } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata = { title: 'About Us — Our Story' };

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Hero */}
      <section style={{ position: 'relative', height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <Image
          src="https://images.unsplash.com/photo-1605810753517-74677eece106?q=80&w=2000"
          alt="About House of Lume"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover' }}
          unoptimized
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,10,5,0.4)', backdropFilter: 'blur(2px)' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '1440px', margin: '0 auto' }}>
          <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: '16px' }}>
            Est. 2021
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 6vw, 5rem)',
              color: 'var(--cream)',
              lineHeight: 1.1,
            }}
          >
            Our Story
          </h1>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '120px 20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <p className="label-caps" style={{ color: 'var(--gold-dark)', marginBottom: '24px' }}>
          The Beginning
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--ember)', marginBottom: '40px' }}>
          Born from a Love of Light
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontSize: '16px', color: 'var(--muted)', lineHeight: 1.8 }}>
          <p>
            House of Lume was founded in 2021, from a small studio and a very big dream. Our founder, inspired by the meditative quality of candlelight, began hand-pouring soy candles during the quieter moments of life.
          </p>
          <p>
            What started as gifts for friends and family quickly became something more. The feedback was unanimous — people felt something. A calm. A ritual. A moment of stillness they had forgotten was possible.
          </p>
          <p>
            Today, House of Lume ships handcrafted candles globally, but our philosophy has never changed: every candle is made by hand, in small batches, with intention.
          </p>
        </div>
        <div className="divider-gold" style={{ marginTop: '48px', marginInline: 'auto' }} />
      </section>

      {/* Values */}
      <section style={{ background: 'var(--cream-high)', padding: '100px 0' }}>
        <div className="container-wide">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)' }}>
              What We Stand For
            </h2>
          </div>
          <div
            className="values-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '48px',
            }}
          >
            {[
              { icon: Leaf, title: 'Sustainability', desc: '100% soy wax, recycled packaging, and zero-waste practices.' },
              { icon: Heart, title: 'Made with Love', desc: 'Every candle poured by hand, never by machine.' },
              { icon: Flame, title: 'Quality First', desc: 'Premium fragrance oils sourced globally. No shortcuts.' },
              { icon: Award, title: 'Clean Burns', desc: 'Vegan, cruelty-free, and phthalate-free fragrances.' },
            ].map((v) => (
              <div key={v.title} style={{ textAlign: 'center' }}>
                <div style={{ width: '64px', height: '64px', background: 'var(--white)', border: '1px solid var(--border-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                  <v.icon size={24} color="var(--gold-dark)" strokeWidth={1.5} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '12px' }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.6 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 20px', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '24px' }}>
          Ready to Find Your Flame?
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '40px', lineHeight: 1.6 }}>
          Explore our full collection of handcrafted luxury candles, designed to elevate the atmosphere of your sanctuary.
        </p>
        <Link href="/products" style={{ textDecoration: 'none' }}>
          <Button variant="gold" style={{ padding: '16px 40px' }}>
            Shop the Collection
          </Button>
        </Link>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 500px) {
          .values-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

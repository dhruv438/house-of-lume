'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function Hero({
  title = 'Light Your World',
  subtitle = 'Handcrafted candles and fragrances designed to transform your space into a sanctuary of warmth and calm.',
  ctaLabel = 'Shop Now',
  ctaHref = '/products',
  secondaryLabel = 'Take the Quiz',
  secondaryHref = '/fragrance-quiz',
}: HeroProps) {
  
  // Animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 'clamp(500px, 80vh, 780px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'var(--ember)',
      }}
    >
      {/* Background image placeholder — atmospheric candle lifestyle */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.18) 0%, transparent 60%),
            radial-gradient(ellipse at 30% 80%, rgba(116,89,66,0.25) 0%, transparent 50%),
            linear-gradient(135deg, #1a0a00 0%, #2d1a0a 40%, #1a0a00 100%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Decorative candle glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        style={{
          position: 'absolute',
          right: '8%',
          bottom: '0',
          width: '420px',
          height: '520px',
          background: 'radial-gradient(ellipse at center bottom, rgba(201,168,76,0.22) 0%, rgba(201,168,76,0.08) 40%, transparent 70%)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        className="container-wide"
        style={{ position: 'relative', zIndex: 1, padding: '80px var(--space-16)' }}
      >
        <motion.div 
          style={{ maxWidth: '640px' }}
          variants={containerVars}
          initial="hidden"
          animate="show"
        >
          {/* Eyebrow */}
          <motion.p
            variants={itemVars}
            className="label-caps"
            style={{
              color: 'var(--gold-light)',
              marginBottom: '24px',
              letterSpacing: '0.18em',
            }}
          >
            House of Lume · Handcrafted Fragrances
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={itemVars}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--cream)',
              marginBottom: '28px',
            }}
          >
            {title}
          </motion.h1>

          {/* Hairline divider */}
          <motion.div
            variants={{
              hidden: { scaleX: 0, originX: 0 },
              show: { scaleX: 1, originX: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const } }
            }}
            style={{
              width: '60px',
              height: '1px',
              background: 'var(--gold)',
              marginBottom: '28px',
            }}
          />

          {/* Subtitle */}
          <motion.p
            variants={itemVars}
            style={{
              fontSize: 'clamp(15px, 2vw, 18px)',
              lineHeight: '1.75',
              color: 'rgba(255,248,243,0.7)',
              marginBottom: '44px',
              maxWidth: '500px',
            }}
          >
            {subtitle}
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={itemVars} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link href={ctaHref} className="btn btn-gold btn-lg" id="hero-shop-btn">
              {ctaLabel}
            </Link>
            <Link href={secondaryHref} className="btn btn-outline btn-lg" id="hero-quiz-btn"
              style={{ borderColor: 'rgba(255,248,243,0.3)', color: 'var(--cream)' }}
            >
              {secondaryLabel}
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={itemVars}
            style={{
              display: 'flex',
              gap: '32px',
              marginTop: '56px',
              flexWrap: 'wrap',
            }}
          >
            {[
              { value: '100%', label: 'Natural Ingredients' },
              { value: '60+', label: 'Hour Burn Time' },
              { value: '50k+', label: 'Happy Customers' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.75rem',
                    fontWeight: 400,
                    color: 'var(--gold-light)',
                    lineHeight: 1,
                    marginBottom: '4px',
                  }}
                >
                  {value}
                </p>
                <p
                  className="label-caps"
                  style={{ color: 'rgba(255,248,243,0.45)', fontSize: '10px', letterSpacing: '0.14em' }}
                >
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '80px',
          background: 'linear-gradient(transparent, var(--cream))',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />
    </section>
  );
}

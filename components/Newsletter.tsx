'use client';

export default function Newsletter() {
  return (
    <section style={{ padding: '100px 20px', background: 'var(--cream)', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '16px' }}>
          Join the Society
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '32px' }}>
          Subscribe to receive updates on new collections, exclusive access to private sales, and behind-the-scenes stories from our atelier.
        </p>
        <form style={{ display: 'flex', gap: '8px', maxWidth: '480px', margin: '0 auto' }} onSubmit={(e) => e.preventDefault()} suppressHydrationWarning>
          <input
            type="email"
            placeholder="Your email address"
            className="input-box"
            required
            style={{ flex: 1 }}
            suppressHydrationWarning
          />
          <button
            type="submit"
            className="btn btn-gold"
            suppressHydrationWarning
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

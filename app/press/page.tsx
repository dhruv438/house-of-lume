export default function PressPage() {
  const PRESS_MENTIONS = [
    {
      publication: "Vogue",
      quote: "House of Lume has completely redefined the luxury home fragrance category. Their Golden Oud is nothing short of an olfactory masterpiece.",
      date: "September 2026"
    },
    {
      publication: "Architectural Digest",
      quote: "More than just a candle; it's a design object. The heavy glass vessels look stunning in any minimalist or maximalist interior.",
      date: "August 2026"
    },
    {
      publication: "Harper's Bazaar",
      quote: "The scent throw is unmatched. A single Lume candle can transform the atmosphere of an entire apartment in minutes.",
      date: "July 2026"
    },
    {
      publication: "GQ",
      quote: "Finally, a fragrance brand that understands moody, complex, and sophisticated scents without being overpowering.",
      date: "May 2026"
    }
  ];

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      {/* Header */}
      <div style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>Press & Accolades</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 5vw, 4.5rem)', color: 'var(--ember)', marginBottom: '32px' }}>
          In the Media
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto' }} />
      </div>

      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px' }}>
          {PRESS_MENTIONS.map((item, idx) => (
            <div key={idx} style={{ background: 'var(--white)', padding: '48px', border: '1px solid var(--border-color)', textAlign: 'center', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--gold-dark)', marginBottom: '24px' }}>
                {item.publication}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--charcoal)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '32px', flex: 1 }}>
                "{item.quote}"
              </p>
              <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px' }}>
                {item.date}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '120px', textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '80px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Press Inquiries</h2>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--muted)', marginBottom: '32px' }}>For all media, PR, and press inquiries, please contact our communications team.</p>
          <a href="mailto:press@houseoflume.com" className="btn btn-outline">Email press@houseoflume.com</a>
        </div>
      </div>
    </div>
  );
}

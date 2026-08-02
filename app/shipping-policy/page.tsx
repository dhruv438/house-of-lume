import Link from 'next/link';

export default function ShippingPolicyPage() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      <div style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>Customer Care</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--ember)', marginBottom: '32px' }}>
          Shipping Policy
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto' }} />
      </div>

      <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--charcoal)', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '32px' }}>
            At House of Lume, we take immense care in packaging and shipping your luxury home fragrances to ensure they arrive in pristine condition. Please review our shipping policies below.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>Processing Time</h2>
          <p style={{ marginBottom: '24px' }}>
            All orders are processed and shipped from our artisanal studio within 1-3 business days. Orders placed on weekends or holidays will be processed on the next business day. During high-volume periods, such as the holiday season, processing may take up to 5 business days.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>Domestic Shipping (US & Canada)</h2>
          <ul style={{ paddingLeft: '24px', marginBottom: '24px' }}>
            <li style={{ marginBottom: '12px' }}><strong>Standard Shipping (5-7 business days):</strong> ₹80.00 flat rate. Free on orders over ₹1000.</li>
            <li style={{ marginBottom: '12px' }}><strong>Expedited Shipping (2-3 business days):</strong> ₹150.00 flat rate.</li>
            <li style={{ marginBottom: '12px' }}><strong>Overnight Shipping (1 business day):</strong> ₹350.00 flat rate. (Orders must be placed by 12 PM EST).</li>
          </ul>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>International Shipping</h2>
          <p style={{ marginBottom: '24px' }}>
            We currently ship to select international destinations, including the UK, EU, Australia, and Japan. International shipping rates are calculated dynamically at checkout based on destination and package weight. Please note that international customers are responsible for any customs duties, taxes, or fees imposed by their local government.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>Summer Shipping Notice</h2>
          <p style={{ marginBottom: '24px' }}>
            Because our candles are made from natural waxes with a low melting point, they are sensitive to extreme heat. During the summer months (June - August), we only ship orders Monday through Wednesday to prevent packages from sitting in hot transit facilities over the weekend.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>Lost or Damaged Items</h2>
          <p style={{ marginBottom: '24px' }}>
            If your order arrives damaged, please <Link href="/contact" style={{ color: 'var(--gold-dark)', textDecoration: 'underline' }}>contact us</Link> within 48 hours of delivery with photographic evidence of the item and packaging, and we will arrange a prompt replacement. We are not responsible for packages that are marked as "Delivered" but are lost or stolen from the premises.
          </p>
        </div>
      </div>
    </div>
  );
}

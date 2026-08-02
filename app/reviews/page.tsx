import { Star } from 'lucide-react';

export default function ReviewsPage() {
  const REVIEWS = [
    { name: "Eleanor V.", rating: 5, date: "October 24, 2026", product: "Golden Oud Pillar", text: "The most intoxicating scent I've ever experienced in a candle. It completely transforms my living room into a luxury hotel lobby. The burn is incredibly clean and even." },
    { name: "James M.", rating: 5, date: "October 12, 2026", product: "Midnight Noir Gift Set", text: "Bought this as a gift for my wife, and we are both obsessed with the Vetiver scent. The packaging alone is a work of art." },
    { name: "Sophia R.", rating: 4, date: "September 28, 2026", product: "Bergamot & Sea Salt", text: "Beautiful fresh scent. It's lighter than their woody fragrances, perfect for the kitchen or bathroom. My only complaint is that I wish they made a larger size!" },
    { name: "William K.", rating: 5, date: "September 15, 2026", product: "Sandalwood Reserve", text: "You can tell the ingredients are top tier. There is no artificial, cloying smell here. Just pure, deep, woody perfection." },
    { name: "Olivia T.", rating: 5, date: "August 30, 2026", product: "Golden Oud Pillar", text: "Worth every penny. The vessel is so heavy and gorgeous, I've already cleaned out my empty one to hold makeup brushes." },
    { name: "Marcus L.", rating: 5, date: "August 14, 2026", product: "Botanical Garden", text: "It literally smells like walking through a damp greenhouse in the best way possible. Complex, green, and floral." }
  ];

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      {/* Header */}
      <div style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>Testimonials</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 5vw, 4.5rem)', color: 'var(--ember)', marginBottom: '32px' }}>
          Customer Reviews
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto' }} />
        
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '32px' }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} size={24} fill="var(--gold-dark)" color="var(--gold-dark)" />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--ember)', fontWeight: 600 }}>4.9/5 Average</span>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '32px' }}>
          {REVIEWS.map((review, idx) => (
            <div key={idx} style={{ background: 'var(--white)', padding: '32px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < review.rating ? "var(--gold-dark)" : "none"} color={i < review.rating ? "var(--gold-dark)" : "var(--border-color)"} />
                  ))}
                </div>
                <span className="label-caps" style={{ color: 'var(--muted)', fontSize: '9px' }}>{review.date}</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', marginBottom: '16px' }}>{review.product}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--charcoal)', lineHeight: 1.6, marginBottom: '24px', flex: 1 }}>
                "{review.text}"
              </p>
              <p className="label-caps" style={{ color: 'var(--muted)', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                {review.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

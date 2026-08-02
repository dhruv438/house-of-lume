'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Link from 'next/link';

const FAQ_DATA = [
  {
    category: "Products & Ingredients",
    questions: [
      {
        q: "What kind of wax do you use?",
        a: "We use a proprietary blend of 100% natural soy and coconut wax. This ensures a clean, slow burn and excellent scent throw without any harmful toxins or soot."
      },
      {
        q: "Are your fragrances safe and non-toxic?",
        a: "Yes, all our fragrances are phthalate-free, paraben-free, and adhere to strict safety standards. We blend high-quality essential oils with safe synthetic fragrances to create complex, beautiful scents."
      },
      {
        q: "How long do your candles burn?",
        a: "Our standard 8oz candles burn for approximately 45-50 hours when burned correctly. Always ensure the first burn melts the wax to the edge of the vessel to prevent tunneling."
      }
    ]
  },
  {
    category: "Shipping & Returns",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping typically takes 3-5 business days within the continental US. Expedited options are available at checkout."
      },
      {
        q: "Do you ship internationally?",
        a: "Currently, we only ship within the United States and Canada. We are working on expanding our international shipping options soon."
      },
      {
        q: "What is your return policy?",
        a: "We accept returns of unused, unlit candles in their original packaging within 14 days of delivery. Please contact our support team to initiate a return."
      }
    ]
  }
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ padding: '24px 0', borderBottom: '1px solid var(--border-color)' }}>
      <button 
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: isOpen ? 'var(--gold-dark)' : 'var(--ember)', transition: 'color 0.2s', paddingRight: '24px' }}>
          {question}
        </h3>
        <span style={{ color: isOpen ? 'var(--gold-dark)' : 'var(--muted)' }}>
          {isOpen ? <Minus size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
        </span>
      </button>
      <div 
        style={{ 
          overflow: 'hidden', 
          transition: 'all 0.3s ease-in-out',
          maxHeight: isOpen ? '200px' : '0',
          opacity: isOpen ? 1 : 0,
          marginTop: isOpen ? '16px' : '0'
        }}
      >
        <p style={{ fontSize: '15px', color: 'var(--ember-muted)', lineHeight: 1.6 }}>
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQPage() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      <div className="container" style={{ paddingTop: '120px' }}>
        <p className="section-label" style={{ textAlign: 'center', marginBottom: '16px' }}>FAQ</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--ember)', textAlign: 'center', marginBottom: '64px' }}>
          Frequently Asked Questions
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto 64px' }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '64px' }}>
          {FAQ_DATA.map((section, idx) => (
            <div key={idx}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                {section.category}
              </h2>
              <div>
                {section.questions.map((faq, fIdx) => (
                  <FAQItem key={fIdx} question={faq.q} answer={faq.a} />
                ))}
              </div>
            </div>
          ))}

          {/* Contact CTA */}
          <div style={{ marginTop: '32px', textAlign: 'center', background: 'var(--cream-high)', padding: '64px 40px', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--ember)', marginBottom: '16px' }}>Still have questions?</h3>
            <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '32px' }}>
              Our customer service team is here to help you.
            </p>
            <Link href="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

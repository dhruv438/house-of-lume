export const metadata = { title: 'Terms & Conditions' };
export default function TermsPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-[#F5EFE6] py-12 px-4 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-2">Legal</p>
        <h1 className="font-display text-4xl text-[#1A0A00]">Terms & Conditions</h1>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16" style={{ color: '#8B7355', lineHeight: 1.8 }}>
        <p className="text-xs text-[#8B7355] mb-8">Last updated: May 2026</p>
        {[
          { title: '1. Acceptance of Terms', body: 'By accessing or using the House of Lume website, you agree to these Terms and Conditions. If you do not agree, please do not use our website.' },
          { title: '2. Products', body: 'All products are handcrafted and subject to availability. We reserve the right to limit quantities. Product images are representative; actual colors may vary slightly.' },
          { title: '3. Pricing', body: 'All prices are in Indian Rupees (INR) and include applicable taxes. Shipping charges are calculated at checkout.' },
          { title: '4. Orders', body: 'Placing an order constitutes an offer to purchase. We reserve the right to accept or decline orders. Order confirmation is sent via email.' },
          { title: '5. Payment', body: 'Payments are processed securely via Razorpay. By making a payment, you agree to Razorpay\'s terms of service.' },
          { title: '6. Intellectual Property', body: 'All content on this website, including text, images, and logos, is the property of House of Lume and may not be reproduced without permission.' },
          { title: '7. Limitation of Liability', body: 'House of Lume is not liable for any indirect, incidental, or consequential damages arising from the use of our products or website.' },
          { title: '8. Governing Law', body: 'These terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of courts in Bangalore, Karnataka.' },
        ].map((s) => (
          <div key={s.title} className="mb-8">
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', color: '#1A0A00', fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{s.title}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

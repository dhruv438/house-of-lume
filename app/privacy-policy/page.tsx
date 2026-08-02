export const metadata = { title: 'Privacy Policy' };
export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-[#F5EFE6] py-12 px-4 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-2">Legal</p>
        <h1 className="font-display text-4xl text-[#1A0A00]">Privacy Policy</h1>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16" style={{ color: '#8B7355', lineHeight: 1.8 }}>
        <p className="text-xs text-[#8B7355] mb-8">Last updated: May 2026</p>
        {[
          { title: '1. Information We Collect', body: 'We collect information you provide directly, such as your name, email address, phone number, and shipping address when you create an account or place an order. We also collect usage data to improve our services.' },
          { title: '2. How We Use Your Information', body: 'We use your information to process orders, send order updates, respond to customer service requests, and send promotional communications (only with your consent).' },
          { title: '3. Data Sharing', body: 'We do not sell your personal information. We share data only with service providers necessary to fulfill your order (e.g., payment processors, shipping partners) and as required by law.' },
          { title: '4. Payment Security', body: 'All payments are processed via Razorpay. We do not store your card details on our servers. Razorpay is PCI-DSS compliant.' },
          { title: '5. Your Rights', body: 'You have the right to access, correct, or delete your personal data. Contact us at privacy@houseoflume.in to exercise these rights.' },
          { title: '6. Cookies', body: 'We use essential cookies for cart functionality and analytics cookies (with consent) to improve our website.' },
          { title: '7. Contact', body: 'For privacy-related questions, contact us at privacy@houseoflume.in.' },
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

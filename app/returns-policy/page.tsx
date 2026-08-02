export const metadata = { title: 'Returns Policy' };
export default function ReturnsPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-[#F5EFE6] py-12 px-4 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-2">Policies</p>
        <h1 className="font-display text-4xl text-[#1A0A00]">Returns Policy</h1>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 prose prose-sm" style={{ color: '#8B7355', lineHeight: 1.8 }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', color: '#1A0A00' }}>7-Day Return Policy</h2>
        <p>We want you to love every House of Lume candle. If you're not completely satisfied, we offer returns within 7 days of delivery for products that are unused and in original packaging.</p>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', color: '#1A0A00' }}>How to Initiate a Return</h2>
        <ol>
          <li>Email us at returns@houseoflume.in with your order number.</li>
          <li>Include photos of the product and packaging.</li>
          <li>Our team will respond within 24 hours with next steps.</li>
          <li>Once approved, ship the item back to us. Return shipping is borne by the customer.</li>
          <li>Upon receipt, we'll process a refund to your original payment method within 5–7 business days.</li>
        </ol>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', color: '#1A0A00' }}>Non-Returnable Items</h2>
        <ul>
          <li>Used candles (burned)</li>
          <li>Custom or personalized orders</li>
          <li>Items marked as final sale</li>
          <li>Items returned after 7 days</li>
        </ul>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', color: '#1A0A00' }}>Damaged or Defective Items</h2>
        <p>If your item arrived damaged, please contact us within 48 hours of delivery with photos. We'll send a replacement at no charge.</p>
        <p>For any questions, reach us at hello@houseoflume.in or +91 98765 43210.</p>
      </div>
    </div>
  );
}

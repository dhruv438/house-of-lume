import Link from 'next/link';
import { Check, Package, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function OrderConfirmationPage() {
  // In a real app, we'd fetch this via params/searchParams
  const mockOrder = {
    number: 'HOL-4829',
    email: 'priya@example.com',
    total: 2698,
    date: 'Oct 14, 2026',
    items: [
      { name: 'Golden Oud Pillar', scent: 'Oud & Amber', qty: 2, price: 849, image: '/placeholder.png' },
      { name: 'Sandalwood Serenity', scent: 'Sandalwood', qty: 1, price: 1000, image: '/placeholder.png' }
    ]
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Success Header */}
        <div className="text-center space-y-6 mb-16 border-b border-(--foreground)/10 pb-16">
          <div className="w-20 h-20 bg-(--gold-accent)/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-(--gold-accent)/30">
            <Check size={32} className="text-(--gold-accent)" />
          </div>
          <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-(--gold-accent) font-bold">Order Complete</p>
          <h1 className="font-cormorant text-5xl md:text-6xl text-foreground">Thank you for your purchase</h1>
          <p className="font-montserrat text-sm tracking-wide text-foreground/60 max-w-lg mx-auto">
            Your order <span className="font-bold text-foreground">#{mockOrder.number}</span> has been confirmed. A confirmation email has been sent to <span className="text-foreground font-medium">{mockOrder.email}</span>.
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-white border border-gray-200 p-8 md:p-12 shadow-sm mb-12">
          <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
            <Package size={24} className="text-(--gold-accent)" />
            <h2 className="font-cormorant text-2xl text-foreground font-bold">Order Summary</h2>
          </div>

          <div className="space-y-6 mb-8 border-b border-gray-100 pb-8">
            {mockOrder.items.map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="relative w-20 h-24 bg-gray-100 shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-montserrat text-xs font-bold text-foreground">{item.name}</h3>
                  <p className="font-montserrat text-[10px] uppercase tracking-widest text-foreground/50 mt-1">{item.scent}</p>
                  <p className="font-montserrat text-[10px] text-foreground/60 mt-2">Qty: {item.qty}</p>
                </div>
                <div className="flex items-center">
                  <p className="font-montserrat text-sm font-bold text-foreground">₹{item.price * item.qty}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 font-montserrat text-xs">
            <div className="flex justify-between text-foreground/60">
              <span>Subtotal</span>
              <span>₹{mockOrder.total}</span>
            </div>
            <div className="flex justify-between text-foreground/60">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold text-foreground text-sm pt-4 border-t border-gray-100">
              <span>Total</span>
              <span className="text-(--gold-accent)">₹{mockOrder.total}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link 
            href="/orders" 
            className="border border-foreground text-foreground font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-4 px-10 text-center hover:bg-foreground hover:text-white transition-colors"
          >
            Track Order
          </Link>
          <Link 
            href="/" 
            className="bg-foreground text-(--gold-accent) font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-4 px-10 text-center hover:bg-black transition-colors flex items-center justify-center gap-3 group"
          >
            Continue Shopping
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </div>
  );
}

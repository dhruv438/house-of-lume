'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { formatPrice } from '@/lib/utils';

export default function SalePage() {
  const [saleProducts, setSaleProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Simple countdown timer logic for visual urgency
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 45,
    seconds: 0
  });

  useEffect(() => {
    const fetchProducts = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .limit(4);
      
      // For demonstration, we'll give them a mock compare_price if they don't have one
      const productsWithDiscount = (data || []).map(p => ({
        ...p,
        compare_price: p.compare_at_price || Math.round(p.price * 1.4)
      }));

      setSaleProducts(productsWithDiscount);
      setLoading(false);
    };
    
    fetchProducts();

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Sale Banner */}
      <div className="bg-[#ba1a1a] text-white py-24 px-6 text-center">
        <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-white/80">
          Private Archive Sale
        </p>
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl tracking-tight mb-8">
          Up to 40% Off
        </h1>
        
        {/* Countdown */}
        <div className="flex justify-center gap-6 md:gap-12 font-cormorant text-4xl md:text-5xl">
          <div className="flex flex-col items-center">
            <span>{String(timeLeft.days).padStart(2, '0')}</span>
            <span className="font-montserrat text-[9px] uppercase tracking-widest mt-2 text-white/60">Days</span>
          </div>
          <span className="text-white/40">:</span>
          <div className="flex flex-col items-center">
            <span>{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="font-montserrat text-[9px] uppercase tracking-widest mt-2 text-white/60">Hours</span>
          </div>
          <span className="text-white/40">:</span>
          <div className="flex flex-col items-center">
            <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="font-montserrat text-[9px] uppercase tracking-widest mt-2 text-white/60">Mins</span>
          </div>
          <span className="text-white/40">:</span>
          <div className="flex flex-col items-center">
            <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="font-montserrat text-[9px] uppercase tracking-widest mt-2 text-white/60">Secs</span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="flex justify-between items-center mb-12 border-b border-(--foreground)/10 pb-4">
          <p className="font-montserrat text-xs tracking-[0.2em] uppercase text-foreground/50 font-bold">
            {loading ? 'Loading...' : `${saleProducts.length} Items on Sale`}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-24 text-foreground/50">Loading sale items...</div>
        ) : saleProducts.length === 0 ? (
          <div className="text-center py-24 text-foreground/50">No items currently on sale.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 gap-y-12 sm:gap-y-16">
            {saleProducts.map((product) => {
              const discountPercent = Math.round((1 - product.price / product.compare_price) * 100);

              return (
                <div key={product.id} className="group flex flex-col relative">
                  <div className="absolute top-4 left-4 z-10 bg-[#ba1a1a] text-white font-montserrat text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1.5 shadow-sm">
                    {discountPercent}% OFF
                  </div>
                  
                  <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-gray-100 mb-6 block">
                    <Image
                      src={product.image || '/placeholder.png'}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
                      <div className="bg-white/95 backdrop-blur-sm text-foreground font-montserrat text-[10px] uppercase tracking-widest font-bold py-4 text-center border border-transparent hover:border-[#ba1a1a] hover:text-[#ba1a1a] transition-colors">
                        Quick Add
                      </div>
                    </div>
                  </Link>
                  
                  <div className="flex flex-col flex-1 text-center">
                    <h3 className="font-cormorant text-2xl text-foreground group-hover:text-(--gold-accent) transition-colors mb-1">
                      <Link href={`/product/${product.slug}`}>{product.name}</Link>
                    </h3>
                    <p className="font-montserrat text-[9px] uppercase tracking-[0.2em] text-foreground/50 font-semibold mb-3">
                      {product.scent_family}
                    </p>
                    <div className="flex items-center justify-center gap-3 mt-auto font-montserrat">
                      <span className="text-sm font-medium text-[#ba1a1a]">₹{formatPrice(product.price)}</span>
                      <span className="text-[10px] text-foreground/40 line-through">₹{formatPrice(product.compare_price)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

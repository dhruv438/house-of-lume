import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';
import { Star } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function BestSellersPage() {
  const supabase = await createClient();
  
  // In a real scenario, this would sort by units sold
  // For now, we'll just fetch a few products to showcase
  const { data: bestSellers } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .limit(6);

  const products = bestSellers || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-[#1A0A00] py-24 px-6 text-center border-b border-black">
        <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-(--gold-accent) font-bold mb-6">
          The Icons
        </p>
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl text-white tracking-tight mb-6">
          Best Sellers
        </h1>
        <p className="font-montserrat text-xs tracking-wide text-white/60 max-w-lg mx-auto">
          Our most coveted fragrances. Beloved by many, perfected by us.
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        {products.length === 0 ? (
          <div className="text-center py-12 text-foreground/50">
            No products available yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-12 gap-y-12 sm:gap-y-20">
            {products.map((product: any, index: number) => (
              <div key={product.id} className="group flex flex-col relative">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-foreground font-montserrat text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1.5 shadow-sm flex items-center gap-2">
                  <span className="text-(--gold-accent)">#{index + 1}</span> 
                </div>
                <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-gray-100 mb-6 block">
                  <Image
                    src={product.image || '/placeholder.png'}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
                    <div className="bg-white/95 backdrop-blur-sm text-foreground font-montserrat text-[10px] uppercase tracking-widest font-bold py-4 text-center border border-transparent hover:border-(--gold-accent) transition-colors">
                      Quick Add
                    </div>
                  </div>
                </Link>
                
                <div className="flex flex-col flex-1 text-center">
                  <div className="flex items-center justify-center gap-1 mb-3 text-(--gold-accent)">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <span className="font-montserrat text-[9px] text-foreground/50 ml-1">(128)</span>
                  </div>
                  <h3 className="font-cormorant text-2xl text-foreground group-hover:text-(--gold-accent) transition-colors mb-1">
                    <Link href={`/product/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <p className="font-montserrat text-[9px] uppercase tracking-[0.2em] text-foreground/50 font-semibold mb-3">
                    {product.scent_family}
                  </p>
                  <p className="font-montserrat text-sm font-medium text-foreground mt-auto">
                    ₹{formatPrice(product.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

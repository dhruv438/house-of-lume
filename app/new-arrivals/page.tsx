import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function NewArrivalsPage() {
  const supabase = await createClient();
  const { data: newArrivals } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(4);

  const arrivals = newArrivals || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-[#fcfcfc] py-24 px-6 text-center border-b border-(--foreground)/5">
        <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-(--gold-accent) font-bold mb-6">
          Latest Additions
        </p>
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight mb-6">
          New Arrivals
        </h1>
        <p className="font-montserrat text-xs tracking-wide text-foreground/60 max-w-lg mx-auto">
          Discover our newest fragrances and seasonal exclusives, crafted to elevate your space.
        </p>
      </div>

      {arrivals.length === 0 ? (
        <div className="text-center py-24 font-montserrat text-sm tracking-wide text-foreground/60 max-w-lg mx-auto">
          No new arrivals at the moment. Please check back later.
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          {/* Featured New Arrival */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-24">
            <div className="relative aspect-4/5 w-full">
              <Image 
                src={arrivals[0].image || '/placeholder.png'} 
                alt={arrivals[0].name}
                fill
                className="object-cover"
              />
              <div className="absolute top-6 left-6 bg-foreground text-(--gold-accent) font-montserrat text-[9px] uppercase tracking-[0.2em] font-bold px-4 py-2">
                Just Added
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="font-cormorant text-4xl md:text-5xl text-foreground leading-tight">
                {arrivals[0].name}
              </h2>
              <p className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-foreground/50 font-bold">
                {arrivals[0].scent_family || 'Signature'}
              </p>
              <p className="font-montserrat text-sm leading-relaxed text-foreground/70 line-clamp-3">
                {arrivals[0].description}
              </p>
              <p className="font-montserrat text-xl font-medium text-foreground">
                ₹{formatPrice(arrivals[0].price)}
              </p>
              <div className="pt-4 flex gap-4">
                <button className="flex-1 bg-foreground text-(--gold-accent) font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-4 hover:bg-black transition-colors">
                  Add to Cart
                </button>
                <Link 
                  href={`/product/${arrivals[0].slug}`}
                  className="flex-1 border border-foreground text-foreground font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-4 text-center hover:bg-gray-50 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>

          {/* Rest of New Arrivals Grid */}
          {arrivals.length > 1 && (
            <div className="border-t border-(--foreground)/10 pt-16">
              <h3 className="font-cormorant text-3xl text-foreground mb-12 text-center">More New Arrivals</h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 gap-y-12 sm:gap-y-16">
                {arrivals.slice(1).map((product: any) => (
                  <div key={product.id} className="group flex flex-col relative">
                    <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-foreground font-montserrat text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1.5 shadow-sm">
                      New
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
            </div>
          )}
        </div>
      )}
    </div>
  );
}

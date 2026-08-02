import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';

// For the prototype, we mock valid types and slugs
const VALID_TYPES = ['scent', 'occasion', 'wax-type', 'size'];

export default async function DynamicCategoryPage({ params }: { params: Promise<{ type: string; slug: string }> }) {
  const resolvedParams = await params;
  
  if (!VALID_TYPES.includes(resolvedParams.type)) {
    notFound();
  }

  const supabase = await createClient();

  // In a real app, you would query specifically based on category relationships
  // For now, we'll fetch products that match the scent_family for the 'scent' type,
  // or just fetch all active products and filter loosely if type is something else
  let { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true);

  products = products || [];

  const categoryProducts = products.filter(p => {
    if (resolvedParams.type === 'scent') {
      return (p.scent_family ?? '').toLowerCase().includes(resolvedParams.slug.toLowerCase().replace('-', ' '));
    }
    return true; // Mock fallback for other types
  });

  // Format title
  const formattedSlug = resolvedParams.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const formattedType = resolvedParams.type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="min-h-screen bg-background">
      {/* Category Header */}
      <div className="bg-[#fcfcfc] py-24 px-6 text-center border-b border-(--foreground)/5">
        <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-(--gold-accent) font-bold mb-6">
          Shop by {formattedType}
        </p>
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight mb-6">
          {formattedSlug}
        </h1>
        <p className="font-montserrat text-xs tracking-wide text-foreground/60 max-w-lg mx-auto">
          Explore our curated collection of {formattedSlug.toLowerCase()} fragrances.
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="flex justify-between items-center mb-12 border-b border-(--foreground)/10 pb-4">
          <p className="font-montserrat text-xs tracking-[0.2em] uppercase text-foreground/50 font-bold">
            {categoryProducts.length} Products
          </p>
          <div className="flex gap-6">
            <button className="font-montserrat text-[10px] uppercase tracking-widest text-foreground/60 hover:text-(--gold-accent) transition-colors">
              Filter
            </button>
            <button className="font-montserrat text-[10px] uppercase tracking-widest text-foreground/60 hover:text-(--gold-accent) transition-colors">
              Sort
            </button>
          </div>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 gap-y-12 sm:gap-y-16">
            {categoryProducts.map((product) => (
              <div key={product.id} className="group flex flex-col">
                <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-gray-100 mb-6 block">
                  <Image
                    src={product.image || '/placeholder.png'}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  {/* Quick Add overlay */}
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
        ) : (
          <div className="text-center py-24 space-y-6">
            <h3 className="font-cormorant text-3xl text-foreground">No products found</h3>
            <p className="font-montserrat text-sm tracking-wide text-foreground/60 max-w-md mx-auto">
              We currently don't have any products in this specific category. Please check back later or explore our other collections.
            </p>
            <Link 
              href="/collections"
              className="inline-block bg-foreground text-(--gold-accent) font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-4 px-10 mt-4 hover:bg-black transition-colors"
            >
              View All Collections
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

import Link from 'next/link';
import { ColorChangeCard } from '@/components/ui/color-change-card';
import { createClient } from '@/utils/supabase/server';

const CATEGORY_IMAGES = [
  'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80', // 1
  'https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?w=800&q=80', // 2
  'https://images.unsplash.com/photo-1596433809252-260c2745fa97?w=800&q=80', // 3
  'https://images.unsplash.com/photo-1574226344565-fbd15893dffb?w=800&q=80', // 4
];

const CATEGORIES = [
  {
    id: 'candles',
    label: 'Candles',
    description: 'Soy & coconut wax',
    href: '/categories/candles',
    emoji: '🕯️',
    bg: '#f2e6da',
  },
  {
    id: 'diffusers',
    label: 'Diffusers',
    description: 'Reed & electric',
    href: '/categories/diffusers',
    emoji: '🌿',
    bg: '#ece1d4',
  },
  {
    id: 'gift-sets',
    label: 'Gift Sets',
    description: 'Curated collections',
    href: '/gift-sets',
    emoji: '🎁',
    bg: '#f8ecdf',
  },
  {
    id: 'new-arrivals',
    label: 'New Arrivals',
    description: 'Just landed',
    href: '/new-arrivals',
    emoji: '✨',
    bg: '#fef2e5',
  },
];

export default async function ShopByCategory() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('status', 'Active')
    .limit(4);

  const activeCategories = categories || [];

  return (
    <section id="shop-by-category" className="section-sm">
      <div className="container-wide">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p className="section-label">Browse</p>
          <h2 className="section-title">Shop by Category</h2>
        </div>

        {/* Category Grid */}
        <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-4 md:gap-8" style={{ margin: '0 auto' }}>
          {activeCategories.map((cat, index) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              id={`category-${cat.id}`}
              className="min-w-0"
              style={{ textDecoration: 'none' }}
            >
              <ColorChangeCard
                heading={cat.name}
                description={cat.description || 'Discover items'}
                imgSrc={cat.image_url || CATEGORY_IMAGES[index % CATEGORY_IMAGES.length]}
              />
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link href="/categories" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            View All Categories
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .category-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env.local
dotenv.config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase URL or Key in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Define categories we want to seed
const categoriesData = [
  { slug: 'candles', name: 'Candles' },
  { slug: 'gift-sets', name: 'Gift Sets' },
  { slug: 'custom', name: 'Custom Creations' },
  { slug: 'seasonal', name: 'Seasonal' },
];

// Mock data (we copy it here to avoid complex Next.js @/ aliases when running a raw node script)
const productsData = [
  {
    name: 'Golden Oud Pillar',
    slug: 'golden-oud-pillar',
    description: 'A rich, smoky oud blended with warm amber and sandalwood. Hand-poured in a gold-dipped pillar mold using 100% soy wax. Perfect for meditation and luxury evenings.',
    price: 849,
    original_price: 1200,
    stock: 24,
    categoryIdSlug: 'candles',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=800',
      'https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?q=80&w=800'
    ],
    is_new: true,
    is_best_seller: true,
    is_featured: true,
    scent_family: 'Woody & Oriental',
    scent_notes: ['Oud', 'Amber', 'Sandalwood'],
    burn_time: '45–50 hrs',
    rating: 4.8,
    review_count: 32,
  },
  {
    name: 'Midnight Noir Gift Set',
    slug: 'midnight-noir-gift-set',
    description: 'Three signature scents in elegant matte black jars — Oud, Vetiver, and Black Rose. Gift-wrapped with premium ribbon. A timeless gesture for the ones who deserve the finest.',
    price: 1999,
    original_price: 2800,
    stock: 12,
    categoryIdSlug: 'gift-sets',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=800'
    ],
    is_new: false,
    is_best_seller: true,
    is_featured: true,
    scent_family: 'Assorted',
    scent_notes: ['Oud', 'Vetiver', 'Black Rose'],
    burn_time: '35 hrs each',
    rating: 4.9,
    review_count: 58,
  },
  {
    name: 'Rose & Lavender Soy',
    slug: 'rose-lavender-soy',
    description: 'Botanically infused soy wax candle with dried rose petals and lavender buds. Gentle, calming, and beautiful on any shelf. Vegan and cruelty-free.',
    price: 649,
    stock: 38,
    categoryIdSlug: 'candles',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=800',
    images: ['https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=800'],
    is_new: false,
    is_best_seller: false,
    is_featured: false,
    scent_family: 'Floral',
    scent_notes: ['Rose Petals', 'Lavender'],
    burn_time: '35–40 hrs',
    rating: 4.7,
    review_count: 21,
  },
  {
    name: 'Forest Floor Terracotta',
    slug: 'forest-floor-terracotta',
    description: 'Earthy, grounding. Petrichor, damp moss, and cedarwood in a hand-thrown terracotta vessel that doubles as a planter after the candle is done. Zero waste luxury.',
    price: 799,
    original_price: 999,
    stock: 18,
    categoryIdSlug: 'candles',
    image: 'https://images.unsplash.com/photo-1596223575459-0fbc35da0a45?q=80&w=800',
    images: ['https://images.unsplash.com/photo-1596223575459-0fbc35da0a45?q=80&w=800'],
    is_new: true,
    is_best_seller: false,
    is_featured: true,
    scent_family: 'Earthy',
    scent_notes: ['Petrichor', 'Moss', 'Cedarwood'],
    burn_time: '50 hrs',
    rating: 4.6,
    review_count: 14,
  },
  {
    name: 'Winter Spice Collection',
    slug: 'winter-spice-collection',
    description: 'Limited edition festive trio — Cinnamon & Clove, Pine & Bergamot, and Mulled Wine. Each candle is hand-stamped with a holiday motif. Makes the perfect holiday gift.',
    price: 1599,
    original_price: 2200,
    stock: 7,
    categoryIdSlug: 'gift-sets',
    image: 'https://images.unsplash.com/photo-1606240704255-ac826bbdef93?q=80&w=800',
    images: ['https://images.unsplash.com/photo-1606240704255-ac826bbdef93?q=80&w=800'],
    is_new: true,
    is_best_seller: true,
    is_featured: true,
    scent_family: 'Spicy',
    scent_notes: ['Cinnamon', 'Pine', 'Mulled Wine'],
    burn_time: '30 hrs each',
    rating: 4.9,
    review_count: 43,
  },
  {
    name: 'Bespoke Namaste Candle',
    slug: 'bespoke-namaste-candle',
    description: 'Personalized with your message, name, or date — laser-etched on a premium frosted glass jar. Choose your scent from 12 options. Perfect for weddings and corporate gifting.',
    price: 1299,
    stock: 50,
    categoryIdSlug: 'custom',
    image: 'https://images.unsplash.com/photo-1563889078438-e6d8ce7b77ab?q=80&w=800',
    images: ['https://images.unsplash.com/photo-1563889078438-e6d8ce7b77ab?q=80&w=800'],
    is_new: false,
    is_best_seller: false,
    is_featured: false,
    scent_family: 'Custom',
    scent_notes: ['Your Choice'],
    burn_time: '45 hrs',
    rating: 4.8,
    review_count: 27,
  },
  {
    name: 'Jasmine & Tuberose',
    slug: 'jasmine-tuberose',
    description: 'Inspired by Indian summer evenings, this floral blend captures the essence of fresh jasmine garlands and tuberose blossoms. Romantic and timeless.',
    price: 699,
    stock: 30,
    categoryIdSlug: 'candles',
    image: 'https://images.unsplash.com/photo-1596433809252-260c27459635?q=80&w=800',
    images: ['https://images.unsplash.com/photo-1596433809252-260c27459635?q=80&w=800'],
    is_new: false,
    is_best_seller: true,
    is_featured: true,
    scent_family: 'Floral',
    scent_notes: ['Jasmine', 'Tuberose'],
    burn_time: '40 hrs',
    rating: 4.7,
    review_count: 19,
  },
  {
    name: 'Sacred Sandalwood',
    slug: 'sacred-sandalwood',
    description: 'Pure Mysore sandalwood essence in a minimal cream ceramic vessel. Calming, meditative, and deeply luxurious. Our best-selling year-round scent.',
    price: 899,
    original_price: 1100,
    stock: 45,
    categoryIdSlug: 'candles',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=800',
    images: ['https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=800'],
    is_new: true,
    is_best_seller: true,
    is_featured: false,
    scent_family: 'Woody',
    scent_notes: ['Sandalwood'],
    burn_time: '50 hrs',
    rating: 4.9,
    review_count: 67,
  }
];

async function seed() {
  console.log('Starting DB seed...');

  // 1. Insert Categories
  for (const cat of categoriesData) {
    const { error } = await supabase
      .from('categories')
      .upsert({ slug: cat.slug, name: cat.name }, { onConflict: 'slug' });
    
    if (error) {
      console.error(`Error inserting category ${cat.name}:`, error);
    }
  }
  console.log('Categories seeded.');

  // 2. Fetch categories to map IDs
  const { data: categories, error: catError } = await supabase.from('categories').select('*');
  if (catError) {
    console.error('Error fetching categories:', catError);
    return;
  }
  
  const categoryMap: Record<string, string> = {};
  categories?.forEach(c => {
    categoryMap[c.slug] = c.id;
  });

  // 3. Insert Products
  for (const prod of productsData) {
    // We map the slug to the actual category ID in DB
    const category_id = categoryMap[prod.categoryIdSlug];
    const { categoryIdSlug, ...productToInsert } = prod;
    
    const { error } = await supabase
      .from('products')
      .upsert({ 
        ...productToInsert, 
        category_id 
      }, { onConflict: 'slug' });
      
    if (error) {
      console.error(`Error inserting product ${prod.name}:`, error);
    }
  }
  
  console.log('Products seeded.');
  console.log('Seeding complete!');
}

seed().catch(console.error);

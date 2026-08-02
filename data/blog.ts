export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export const MOCK_ARTICLES: BlogPost[] = [
  {
    slug: 'art-of-candle-care',
    title: 'The Art of Candle Care: Extending the Life of Your Lume',
    excerpt: 'Discover the essential rituals to ensure your House of Lume candles burn perfectly every time, from the crucial first burn to proper wick trimming.',
    category: 'Guides',
    date: 'OCTOBER 12, 2026',
    readTime: '4 MIN READ',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=1600',
    content: `
      <p>There is a distinct art to caring for your candles, a ritual that goes beyond simply striking a match. To experience the full depth of our fragrances and ensure a clean, beautiful burn every time, one must understand the delicate balance of wax, wick, and flame.</p>
      
      <h2>The Crucial First Burn</h2>
      <p>Perhaps the most important moment in a candle's life is its very first burn. Wax has a memory. If you extinguish the flame before the melt pool reaches the edges of the vessel, the candle will tunnel downwards in all future burns, leaving precious wax wasted on the sides.</p>
      <p>Always allow your candle to burn for 3-4 hours on the first light, ensuring the surface is completely liquid. This sets the stage for a perfect life cycle.</p>

      <h2>Trimming the Wick</h2>
      <p>Before every single lighting, the wick must be trimmed to exactly 1/4 inch. A wick that is too long will cause the flame to smoke, mushroom, and burn too hot, which burns away the fragrance oils too quickly.</p>

      <h2>Knowing When to Say Goodbye</h2>
      <p>It is difficult to part with a beloved fragrance, but burning a candle down to the very bottom can overheat the glass vessel and cause it to shatter. Stop burning your candle when exactly 1/2 inch of wax remains at the bottom.</p>
    `
  },
  {
    slug: 'scent-layering',
    title: 'Scent Layering: Creating a Custom Home Fragrance',
    excerpt: 'Learn how to combine different candle fragrances in your home to create a unique, multi-dimensional olfactory experience.',
    category: 'Fragrance',
    date: 'SEPTEMBER 28, 2026',
    readTime: '6 MIN READ',
    image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=1600',
    content: `
      <p>Scent layering is the sophisticated art of combining multiple fragrances in your home to create an entirely new, personalized aroma profile. Just as a perfumer blends top, heart, and base notes, you can orchestrate a symphony of scents in your living spaces.</p>
      
      <h2>The Principles of Layering</h2>
      <p>The key to successful layering is choosing complementary scents rather than competing ones. Start by pairing a dominant, rich fragrance (like our Golden Oud) with a lighter, fresher scent (like Bergamot & Sea Salt) to add brightness without overwhelming the senses.</p>

      <h2>Room-by-Room Strategy</h2>
      <p>Instead of burning multiple candles in the same room, try the "drift" method. Burn a warm, inviting scent in the living room, and a clean, floral scent in the adjacent hallway. As you move between spaces, the fragrances naturally intermingle in the air.</p>
    `
  },
  {
    slug: 'behind-the-scenes-oud',
    title: 'Behind the Scenes: Sourcing Our Golden Oud',
    excerpt: 'Take a journey with us to the Middle East as we explore the rich history and meticulous process behind sourcing our signature Oud fragrance.',
    category: 'Behind the Brand',
    date: 'AUGUST 15, 2026',
    readTime: '8 MIN READ',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=1600',
    content: `
      <p>Oud, often called "liquid gold," is one of the most precious and expensive raw fragrance materials in the world. Its deep, resinous, and complex aroma forms the heart of our most celebrated candle collections.</p>
      
      <h2>The Origins of Oud</h2>
      <p>Derived from the resinous heartwood of the agar tree, Oud is created through a natural defense mechanism. We partner with sustainable plantations in Southeast Asia to ensure ethical harvesting practices that protect both the environment and local communities.</p>

      <h2>The Extraction Process</h2>
      <p>Extracting the pure essential oil is a labor-intensive process that requires immense skill. Our master perfumers carefully blend this precious oil with complementary notes of amber and sandalwood to create a fragrance that is both opulent and grounded.</p>
    `
  },
  {
    slug: 'seasonal-transitions',
    title: 'Transitioning Your Home Fragrance for Autumn',
    excerpt: 'As the air turns crisp, discover our curated selection of warm, spicy, and woody scents to perfectly complement the changing seasons.',
    category: 'Lifestyle',
    date: 'AUGUST 02, 2026',
    readTime: '5 MIN READ',
    image: 'https://images.unsplash.com/photo-1557161474-0ebc5c5dc07e?auto=format&fit=crop&q=80&w=1600',
    content: `
      <p>Just as we transition our wardrobes for the changing seasons, our home fragrance should evolve to match the shifting atmosphere outside. Autumn calls for warmth, depth, and a sense of cozy enclosure.</p>
      
      <h2>Embracing Spice and Wood</h2>
      <p>As the days grow shorter and the air turns crisp, we naturally gravitate towards scents that evoke comfort. Notes of cinnamon, clove, cedarwood, and smoky vetiver create an inviting sanctuary against the chill.</p>
      
      <h2>The Autumn Ritual</h2>
      <p>Lighting a candle becomes a defining evening ritual during the autumn months. We recommend creating "fragrance zones" — a spiced scent in the kitchen, and a deep, woody aroma in the living room where you unwind.</p>
    `
  }
];

export async function getBlogPosts(): Promise<BlogPost[]> {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_ARTICLES);
    }, 400);
  });
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const post = MOCK_ARTICLES.find(p => p.slug === slug);
      resolve(post);
    }, 300);
  });
}

import { createClient } from '@/lib/supabase/server';
import { Product } from '@/types/product';

export async function getProducts(options?: {
  categoryId?: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  sort?: string;
  limit?: number;
  query?: string;
  color?: string;
  maxPrice?: number;
  ids?: string[];
}) {
  const supabase = await createClient();
  let query = supabase.from('products').select(`
    *,
    category:categories (
      id,
      name,
      slug
    ),
    variants:product_variants(*)
  `);

  if (options?.categoryId) {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(options.categoryId);
    if (isUuid) {
      query = query.eq('category_id', options.categoryId);
    } else {
      const { data: catData } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', options.categoryId)
        .maybeSingle();
      if (catData) {
        query = query.eq('category_id', catData.id);
      } else {
        return [];
      }
    }
  }
  
  if (options?.ids && options.ids.length > 0) {
    query = query.in('id', options.ids);
  } else if (options?.ids && options.ids.length === 0) {
    return []; // Return empty if an empty array of IDs is passed
  }

  
  if (options?.query) {
    query = query.ilike('name', `%${options.query}%`);
  }

  if (options?.color) {
    query = query.contains('colors', [options.color]);
  }

  if (options?.maxPrice) {
    query = query.lte('price', options.maxPrice);
  }

  if (options?.isBestSeller) {
    query = query.eq('is_best_seller', true);
  }
  if (options?.isNew) {
    query = query.eq('is_new', true);
  }
  if (options?.isFeatured) {
    query = query.eq('is_featured', true);
  }

  // Sorting
  if (options?.sort) {
    switch (options.sort) {
      case 'price_asc':
        query = query.order('price', { ascending: true });
        break;
      case 'price_desc':
        query = query.order('price', { ascending: false });
        break;
      case 'rating':
        query = query.order('rating', { ascending: false });
        break;
      case 'newest':
      default:
        query = query.order('created_at', { ascending: false });
        break;
    }
  } else {
    query = query.order('created_at', { ascending: false });
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  // Map database format to frontend Product type
  return data.map((item: any) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    description: item.description,
    price: Number(item.price),
    originalPrice: item.original_price ? Number(item.original_price) : undefined,
    stock: item.stock,
    categoryId: item.category_id,
    category: item.category,
    image: item.image,
    images: item.images,
    isNew: item.is_new,
    isBestSeller: item.is_best_seller,
    isFeatured: item.is_featured,
    scentFamily: item.scent_family,
    scentNotes: item.scent_notes,
    burnTime: item.burn_time,
    rating: Number(item.rating),
    reviewCount: item.review_count,
    approxWeight: item.approx_weight,
    createdAt: item.created_at,
    colors: item.colors || [],
  })) as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      category:categories (
        id,
        name,
        slug
      ),
      variants:product_variants(*)
    `)
    .eq('slug', slug)
    .single();

  if (error || !data) {
    console.error(`Error fetching product ${slug}:`, error);
    return null;
  }

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: Number(data.price),
    originalPrice: data.original_price ? Number(data.original_price) : undefined,
    stock: data.stock,
    categoryId: data.category_id,
    category: data.category,
    image: data.image,
    images: data.images,
    isNew: data.is_new,
    isBestSeller: data.is_best_seller,
    isFeatured: data.is_featured,
    scentFamily: data.scent_family,
    scentNotes: data.scent_notes,
    burnTime: data.burn_time,
    rating: Number(data.rating),
    reviewCount: data.review_count,
    approxWeight: data.approx_weight,
    createdAt: data.created_at,
    colors: data.colors || [],
  } as Product;
}

export async function getCategories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');
    
  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
  
  return data;
}

export async function getProductReviews(productId: string) {
  const supabase = await createClient();
  const { data: reviews, error } = await supabase
    .from('reviews')
    .select(`
      id,
      user_id,
      rating,
      comment,
      created_at
    `)
    .eq('product_id', productId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
  
  if (!reviews || reviews.length === 0) return [];

  // Fetch profiles for these users
  const userIds = [...new Set(reviews.map((r: any) => r.user_id))].filter(Boolean);
  let profiles: any[] = [];
  
  if (userIds.length > 0) {
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name')
      .in('id', userIds);
      
    if (!profileError && profileData) {
      profiles = profileData;
    }
  }

  return reviews.map((review: any) => {
    const profile = profiles.find((p: any) => p.id === review.user_id);
    return {
      id: review.id,
      rating: review.rating,
      comment: review.comment,
      created_at: review.created_at,
      user_name: profile?.full_name || 'Anonymous',
    };
  });
}

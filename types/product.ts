// Product types
export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url: string;
  product_count?: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  scent?: string;
  color?: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number; // Base stock if no variants
  categoryId?: string;
  category?: Category;
  image?: string;
  images?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  scentFamily?: string;
  scentNotes?: string[];
  burnTime?: string;
  approxWeight?: string;
  rating?: number;
  reviewCount?: number;
  createdAt: string;
  colors?: string[];
  // Legacy fields below
  image_url?: string;
  is_active?: boolean;
  weight_grams?: number;
  created_at?: string;
  scent?: string;
  compare_price?: number;
  category_id?: string;
  burn_time?: string;
  avg_rating?: number;
  review_count?: number;
}

export interface CartItem {
  product: Product;
  selectedScent?: string;
  selectedColor?: string;
  quantity: number;
}

export interface Review {
  id: string;
  user_id: string;
  user_name: string;
  product_id: string;
  rating: number;
  comment: string;
  created_at: string;
}

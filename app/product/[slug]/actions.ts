'use server';

import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { createClient as createBrowserClient } from '@/utils/supabase/server';

export async function submitReviewAction(formData: FormData) {
  const productId = formData.get('productId') as string;
  const rating = parseInt(formData.get('rating') as string);
  const comment = formData.get('comment') as string;

  if (!productId || !rating || rating < 1 || rating > 5) {
    return { error: 'Invalid review data' };
  }

  const supabase = await createBrowserClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'You must be logged in to leave a review' };
  }

  // Check if user already reviewed this product
  const { data: existing } = await supabase
    .from('reviews')
    .select('id')
    .eq('product_id', productId)
    .eq('user_id', user.id)
    .single();

  if (existing) {
    return { error: 'You have already reviewed this product' };
  }

  const { error } = await supabase.from('reviews').insert({
    product_id: productId,
    user_id: user.id,
    rating,
    comment: comment?.trim() || null,
  });

  if (error) {
    console.error('Review insert error:', error);
    return { error: 'Failed to submit review. Please try again.' };
  }

  return { success: true };
}

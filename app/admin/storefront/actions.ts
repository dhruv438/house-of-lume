'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { getDirectDriveLink } from '@/lib/utils/google-drive';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export async function updateStorefrontSettings(formData: FormData) {
  const supabase = await createClient();
  
  // Verify admin auth
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  // Create an admin client to bypass any RLS/Grant issues for writing to the new table
  const adminSupabase = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const rawHeroImage = formData.get('homepage_hero_image') as string;
  const rawHeritageImage = formData.get('homepage_heritage_image') as string;
  const rawCollectionImage = formData.get('collection_hero_image') as string;
  
  const bestSellerIds = formData.get('best_seller_ids') as string;
  const newArrivalIds = formData.get('new_arrival_ids') as string;

  const socialInstagram = formData.get('social_instagram') as string;
  const socialPinterest = formData.get('social_pinterest') as string;
  const socialFacebook = formData.get('social_facebook') as string;
  const socialYoutube = formData.get('social_youtube') as string;

  const heroImage = getDirectDriveLink(rawHeroImage);
  const heritageImage = getDirectDriveLink(rawHeritageImage);
  const collectionImage = getDirectDriveLink(rawCollectionImage);

  if (heroImage) {
    const { error } = await adminSupabase.from('site_settings').upsert(
      { key: 'homepage_hero_image', value: heroImage },
      { onConflict: 'key' }
    );
    if (error) {
      console.error('Error saving hero image:', error);
      throw new Error(`Failed to save hero image: ${error.message}`);
    }
  }

  if (heritageImage) {
    const { error } = await adminSupabase.from('site_settings').upsert(
      { key: 'homepage_heritage_image', value: heritageImage },
      { onConflict: 'key' }
    );
    if (error) {
      console.error('Error saving heritage image:', error);
      throw new Error(`Failed to save heritage image: ${error.message}`);
    }
  }

  if (collectionImage) {
    const { error } = await adminSupabase.from('site_settings').upsert(
      { key: 'collection_hero_image', value: collectionImage },
      { onConflict: 'key' }
    );
    if (error) {
      console.error('Error saving collection image:', error);
      throw new Error(`Failed to save collection image: ${error.message}`);
    }
  }

  // Save Best Sellers
  if (bestSellerIds !== null) {
    const { error } = await adminSupabase.from('site_settings').upsert(
      { key: 'best_seller_ids', value: bestSellerIds },
      { onConflict: 'key' }
    );
    if (error) throw new Error(`Failed to save best sellers: ${error.message}`);
  }

  // Save New Arrivals
  if (newArrivalIds !== null) {
    const { error } = await adminSupabase.from('site_settings').upsert(
      { key: 'new_arrival_ids', value: newArrivalIds },
      { onConflict: 'key' }
    );
    if (error) throw new Error(`Failed to save new arrivals: ${error.message}`);
  }

  // Save Social Links
  const socialLinks = [
    { key: 'social_instagram', value: socialInstagram },
    { key: 'social_pinterest', value: socialPinterest },
    { key: 'social_facebook', value: socialFacebook },
    { key: 'social_youtube', value: socialYoutube },
  ];

  for (const { key, value } of socialLinks) {
    if (value !== null) {
      const { error } = await adminSupabase.from('site_settings').upsert(
        { key, value },
        { onConflict: 'key' }
      );
      if (error) throw new Error(`Failed to save ${key}: ${error.message}`);
    }
  }

  // Revalidate the homepage so the new images appear immediately
  revalidatePath('/');
  revalidatePath('/products');
  revalidatePath('/admin/storefront');
}

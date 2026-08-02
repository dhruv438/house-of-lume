import { createClient } from './supabase/server';

export async function fetchStoreCategories() {
  const supabase = await createClient();
  const { data } = await supabase.from('categories').select('*');
  return data || [];
}

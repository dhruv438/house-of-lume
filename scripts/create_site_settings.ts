import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase URL or Key in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createSiteSettings() {
  const { error } = await supabase.rpc('execute_sql', {
    sql_query: `
      CREATE TABLE IF NOT EXISTS public.site_settings (
        id uuid default gen_random_uuid() primary key,
        key text not null unique,
        value text not null
      );

      -- Insert default values if they don't exist
      INSERT INTO public.site_settings (key, value)
      VALUES 
        ('homepage_hero_image', 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=1600&auto=format&fit=crop&q=80'),
        ('homepage_heritage_image', 'https://images.unsplash.com/photo-1595180481232-a7f45778a48b?w=800&auto=format&fit=crop&q=80')
      ON CONFLICT (key) DO NOTHING;
    `
  });

  if (error) {
    console.error('Failed to create site_settings table:', error);
  } else {
    console.log('Successfully created site_settings table and inserted default values.');
  }
}

createSiteSettings();

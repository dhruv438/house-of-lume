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

async function fixRls() {
  const { error } = await supabase.rpc('execute_sql', {
    sql_query: `
      GRANT SELECT ON public.site_settings TO anon, authenticated;
      ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
      DROP POLICY IF EXISTS "Allow public read" ON public.site_settings;
      CREATE POLICY "Allow public read" ON public.site_settings FOR SELECT USING (true);
    `
  });

  if (error) {
    console.error('SQL Error:', error);
  } else {
    console.log('RLS and Grants updated successfully!');
  }
  process.exit(0);
}

fixRls();

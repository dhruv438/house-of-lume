import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl!, supabaseKey!);

async function checkDb() {
  const { data, error } = await supabase.from('products').select('*');
  console.log('Products:', JSON.stringify(data, null, 2));
  if (error) console.error('Error:', error);
  process.exit(0);
}

checkDb();

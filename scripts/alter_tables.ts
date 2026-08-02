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

async function alterTables() {
  // Alter orders table
  const { error: err1 } = await supabase.rpc('execute_sql', {
    sql_query: `
      ALTER TABLE public.orders 
      ADD COLUMN IF NOT EXISTS order_number TEXT,
      ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'paid',
      ADD COLUMN IF NOT EXISTS payment_id TEXT,
      ADD COLUMN IF NOT EXISTS shipping_address JSONB;
    `
  });
  
  if (err1) {
    console.log('Cannot run RPC execute_sql, attempting REST workaround for schema changes by just doing it via postgres if possible, or we will just modify checkout logic.');
  }
}

alterTables().catch(console.error);

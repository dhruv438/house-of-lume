'use server';

import { createClient } from '@supabase/supabase-js';

export async function trackOrderAction(query: string) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Check if query is a UUID
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(query);

    let dbQuery = supabase.from('orders').select('id');

    if (isUuid) {
      dbQuery = dbQuery.eq('id', query);
    } else {
      dbQuery = dbQuery.ilike('order_number', `%${query}%`);
    }

    const { data, error } = await dbQuery.single();

    if (error || !data) {
      return { success: false };
    }

    return { success: true, uuid: data.id };
  } catch (err) {
    console.error('Error tracking order:', err);
    return { success: false };
  }
}

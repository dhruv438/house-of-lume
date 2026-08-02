'use server';

import { createClient } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';

export async function saveSettingsAction(settings: Record<string, string>) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const supabase = createClient(supabaseUrl, supabaseServiceKey);
  
  // We expect an object like { contact_email: '...', contact_phone: '...' }
  const entries = Object.entries(settings);
  
  for (const [key, value] of entries) {
    // Upsert the setting
    const { error } = await supabase
      .from('site_settings')
      .upsert({ key, value }, { onConflict: 'key' });
      
    if (error) {
      console.error(`Failed to save setting ${key}:`, error);
      return { success: false, error: error.message };
    }
  }

  revalidatePath('/', 'layout'); // Revalidate everything so nav/footer/contact pages update
  return { success: true };
}

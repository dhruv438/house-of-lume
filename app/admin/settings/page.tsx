import { createClient } from '@/lib/supabase/server';
import SettingsClient from './SettingsClient';

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  
  // Fetch all site settings
  const { data } = await supabase.from('site_settings').select('key, value');
  
  const initialSettings: Record<string, string> = {};
  if (data) {
    data.forEach(item => {
      initialSettings[item.key] = item.value;
    });
  }

  return <SettingsClient initialSettings={initialSettings} />;
}

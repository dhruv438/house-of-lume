'use server';

import { createClient } from '@supabase/supabase-js';

export async function submitContactMessage(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { success: false, error: 'Name, email, and message are required.' };
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  const { error } = await supabase
    .from('contact_messages')
    .insert({
      name,
      email,
      subject: subject || 'No Subject',
      message
    });

  if (error) {
    console.error('Error saving contact message:', error);
    return { success: false, error: 'Failed to send message. Please try again later.' };
  }

  return { success: true };
}

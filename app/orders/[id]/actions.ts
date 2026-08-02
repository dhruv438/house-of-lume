'use server';

import { createClient } from '@/utils/supabase/server';

export async function submitReturnRequestAction(formData: FormData) {
  const orderId = formData.get('orderId') as string;
  const reason = formData.get('reason') as string;
  const details = formData.get('details') as string;

  if (!orderId || !reason) {
    return { error: 'Please select a reason for your return request.' };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'You must be logged in to request a return.' };
  }

  // Verify the order belongs to this user and is delivered
  const { data: order } = await supabase
    .from('orders')
    .select('id, status, user_id')
    .eq('id', orderId)
    .eq('user_id', user.id)
    .single();

  if (!order) {
    return { error: 'Order not found.' };
  }

  if (order.status !== 'delivered') {
    return { error: 'You can only request a return for delivered orders.' };
  }

  // Check if a return request already exists
  const { data: existing } = await supabase
    .from('return_requests')
    .select('id, status')
    .eq('order_id', orderId)
    .single();

  if (existing) {
    return { error: `A return request for this order already exists (Status: ${existing.status}).` };
  }

  const { error } = await supabase.from('return_requests').insert({
    order_id: orderId,
    user_id: user.id,
    reason,
    details: details?.trim() || null,
    status: 'pending',
  });

  if (error) {
    console.error('Return request error:', error);
    return { error: 'Failed to submit return request. Please try again.' };
  }

  return { success: true };
}

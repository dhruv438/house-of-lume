import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import AddressManager from './AddressManager';

export default async function AddressesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch addresses, ordered by default first, then newest
  const { data: addresses } = await supabase
    .from('addresses')
    .select('*')
    .eq('user_id', user.id)
    .order('is_default', { ascending: false })
    .order('created_at', { ascending: false });

  return (
    <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px', minHeight: '600px' }}>
      <AddressManager initialAddresses={addresses || []} />
      
      <style>{`
        .hover-gold:hover {
          color: var(--gold-dark) !important;
        }
        .hover-red:hover {
          color: var(--error) !important;
        }
      `}</style>
    </div>
  );
}

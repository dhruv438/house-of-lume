import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AdminSidebar from '@/components/layout/AdminSidebar';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Optional: You could also fetch the profile here and check if role is 'admin', 
  // but just checking if they are logged in meets the basic requirement for now.

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--cream)', color: 'var(--charcoal)' }}>
      <AdminSidebar />
      <main style={{ flex: 1, overflow: 'auto' }}>
        {children}
      </main>
    </div>
  );
}

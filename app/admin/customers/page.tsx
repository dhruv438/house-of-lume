import { Users, ShoppingBag, DollarSign } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';
import { createClient } from '@/lib/supabase/server';

export default async function AdminCustomersPage() {
  const supabase = await createClient();

  // Fetch profiles and their orders
  const { data: profiles } = await supabase
    .from('profiles')
    .select('*, orders(id, amount, status)');

  let totalSpentAll = 0;
  let repeatCustomersCount = 0;

  const customers = (profiles || []).map(p => {
    const userOrders = p.orders || [];
    const completedOrders = userOrders.filter((o: any) => o.status !== 'cancelled' && o.status !== 'failed');
    const totalSpent = completedOrders.reduce((acc: number, curr: any) => acc + (Number(curr.amount) || 0), 0);
    
    totalSpentAll += totalSpent;
    if (completedOrders.length > 1) {
      repeatCustomersCount++;
    }

    return {
      id: p.id,
      name: p.full_name || 'Unknown User',
      email: p.email || 'No email provided', // We don't have email in profiles by default, but fallback
      phone: 'N/A', // Not stored in profiles directly unless added
      city: 'N/A', // City isn't stored in profiles currently
      orders: completedOrders.length,
      total_spent: totalSpent,
      joined: p.created_at,
    };
  });

  const avgOrderValue = totalSpentAll > 0 && customers.length > 0 
    ? totalSpentAll / customers.filter(c => c.orders > 0).reduce((acc, c) => acc + c.orders, 0)
    : 0;

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12">
      <div className="border-b border-gray-200 pb-6">
        <h1 className="font-cormorant text-4xl text-foreground uppercase tracking-tight font-bold">Customers</h1>
        <p className="font-montserrat text-xs tracking-widest uppercase text-foreground/50 mt-4">{customers.length} registered customers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Customers', value: String(customers.length), icon: Users, color: 'text-(--gold-accent)' },
          { label: 'Repeat Customers', value: String(repeatCustomersCount), icon: ShoppingBag, color: 'text-foreground' },
          { label: 'Avg. Order Value', value: `₹${formatPrice(avgOrderValue)}`, icon: DollarSign, color: 'text-foreground' },
        ].map(stat => (
          <div key={stat.label} className="bg-white border border-gray-200 p-8 flex items-center gap-6 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-full border border-gray-100">
              <stat.icon size={20} className={stat.color} strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-cormorant text-3xl font-medium text-foreground">{stat.value}</p>
              <p className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-foreground/60 font-semibold mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#fcfcfc] border-b border-gray-100">
              <tr>
                {['Customer', 'Contact', 'City', 'Orders', 'Total Spent', 'Joined'].map(h => (
                  <th key={h} className="px-6 py-4 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.length > 0 ? customers.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-(--gold-accent)/10 rounded-full flex items-center justify-center text-(--gold-accent) font-cormorant font-bold text-lg border border-(--gold-accent)/20 shrink-0">
                        {c.name[0]?.toUpperCase()}
                      </div>
                      <span className="font-montserrat text-xs font-semibold text-foreground tracking-wider">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-montserrat text-[10px] text-foreground/50 tracking-widest mt-1">Check Auth for email</p>
                  </td>
                  <td className="px-6 py-5 font-montserrat text-xs text-foreground/70 uppercase tracking-widest">{c.city}</td>
                  <td className="px-6 py-5">
                    <span className="font-montserrat text-sm font-semibold text-foreground bg-gray-100 px-3 py-1 rounded-full">{c.orders}</span>
                  </td>
                  <td className="px-6 py-5 font-montserrat text-sm font-bold text-(--gold-accent)">₹{formatPrice(c.total_spent)}</td>
                  <td className="px-6 py-5 font-montserrat text-[10px] uppercase tracking-widest text-foreground/50">{formatDate(c.joined)}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-foreground/50 text-sm">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

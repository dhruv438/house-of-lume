'use client';
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatPrice } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';

export default function AdminReportsPage() {
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [lowStock, setLowStock] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function fetchReportData() {
      // Fetch Products
      const { data: products } = await supabase.from('products').select('id, name, stock, price');
      
      // Fetch Order Items for sales calculation
      const { data: orderItems } = await supabase.from('order_items').select('product_id, quantity, price');

      if (products) {
        // Calculate Low Stock
        const ls = products.filter(p => p.stock <= 10).sort((a, b) => a.stock - b.stock);
        setLowStock(ls);

        // Calculate Top Products based on order items
        if (orderItems && orderItems.length > 0) {
          const salesMap: Record<string, { name: string, sold: number, revenue: number }> = {};
          
          products.forEach(p => {
            salesMap[p.id] = { name: p.name, sold: 0, revenue: 0 };
          });

          orderItems.forEach(item => {
            if (salesMap[item.product_id]) {
              salesMap[item.product_id].sold += item.quantity;
              salesMap[item.product_id].revenue += item.quantity * Number(item.price);
            }
          });

          const tp = Object.values(salesMap)
            .filter(p => p.sold > 0)
            .sort((a, b) => b.sold - a.sold)
            .slice(0, 5);
          
          setTopProducts(tp);
        } else {
          // No sales yet
          setTopProducts([]);
        }
      }
      setLoading(false);
    }
    
    fetchReportData();
  }, []);

  if (loading) {
    return <div className="p-8 text-foreground/50">Loading reports...</div>;
  }

  return (
    <div className="p-6 lg:p-8 space-y-8">
      <div>
        <h1 className="font-display text-3xl text-[#1A0A00]">Reports</h1>
        <p className="text-sm text-[#8B7355] mt-1">Business analytics overview</p>
      </div>

      {/* Top Products Chart */}
      <div className="bg-white border border-[#E8D5B7] p-6">
        <h2 className="font-display text-xl text-[#1A0A00] mb-6">Top Products by Units Sold</h2>
        {topProducts.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={topProducts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F0E6D3" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#8B7355' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#3D2B1F' }} width={160} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`${v} units`, 'Sold']} contentStyle={{ border: '1px solid #E8D5B7', fontSize: 11 }} />
              <Bar dataKey="sold" fill="#C9A84C" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-[#8B7355] text-sm py-12 text-center">No sales data available yet.</div>
        )}
      </div>

      {/* Revenue by product */}
      <div className="bg-white border border-[#E8D5B7]">
        <div className="p-5 border-b border-[#E8D5B7]">
          <h2 className="font-display text-xl text-[#1A0A00]">Revenue by Product</h2>
        </div>
        <div className="divide-y divide-[#E8D5B7]">
          {topProducts.length > 0 ? topProducts.map((p, i) => (
            <div key={p.name} className="flex items-center justify-between px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#8B7355] w-5">#{i + 1}</span>
                <span className="text-sm text-[#1A0A00]">{p.name}</span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <span className="text-[#8B7355]">{p.sold} sold</span>
                <span className="font-semibold text-[#C9A84C]">{formatPrice(p.revenue)}</span>
              </div>
            </div>
          )) : (
            <div className="text-[#8B7355] text-sm py-8 text-center">No sales data available yet.</div>
          )}
        </div>
      </div>

      {/* Low Stock Report */}
      <div className="bg-white border border-[#E8D5B7]">
        <div className="flex items-center justify-between p-5 border-b border-[#E8D5B7]">
          <h2 className="font-display text-xl text-[#1A0A00]">⚠️ Low Stock Report</h2>
          <span className="text-xs text-red-500 font-semibold">{lowStock.length} items need restocking</span>
        </div>
        <div className="divide-y divide-[#E8D5B7]">
          {lowStock.length > 0 ? lowStock.map((p) => (
            <div key={p.id} className="flex items-center justify-between px-5 py-3">
              <span className="text-sm text-[#1A0A00]">{p.name}</span>
              <div className="flex items-center gap-4">
                <div className="w-24 bg-[#F0E6D3] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C9A84C] rounded-full"
                    style={{ width: `${Math.min(100, (p.stock / 50) * 100)}%` }}
                  />
                </div>
                <span className={`text-xs font-bold w-12 text-right ${p.stock <= 5 ? 'text-red-500' : 'text-amber-500'}`}>
                  {p.stock} left
                </span>
              </div>
            </div>
          )) : (
            <div className="text-[#8B7355] text-sm py-8 text-center">Inventory levels are healthy.</div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PackageOpen, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Product } from '@/types/product';

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');
    
    if (data) {
      setProducts(data.map((item: any) => ({
        id: item.id,
        name: item.name,
        slug: item.slug,
        stock: item.stock,
      } as Product)));
    }
    setLoading(false);
  };

  const updateStock = async (id: string, newStock: number) => {
    setUpdatingId(id);
    const { error } = await supabase
      .from('products')
      .update({ stock: newStock })
      .eq('id', id);
    
    if (!error) {
      setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: newStock } : p));
    }
    setUpdatingId(null);
  };

  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.stock <= 5).length;

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Inventory</h1>
          <p className="label-caps" style={{ color: 'var(--muted)', marginTop: '8px' }}>Manage stock levels</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: 'rgba(201,168,76,0.1)', padding: '12px', borderRadius: '50%' }}>
            <PackageOpen size={24} color="var(--gold-dark)" />
          </div>
          <div>
            <p className="label-caps" style={{ color: 'var(--muted)', marginBottom: '4px' }}>Total Products</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '24px', color: 'var(--ember)', fontWeight: 600 }}>{loading ? '-' : totalProducts}</p>
          </div>
        </div>
        <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: 'rgba(244,67,54,0.1)', padding: '12px', borderRadius: '50%' }}>
            <AlertCircle size={24} color="var(--error)" />
          </div>
          <div>
            <p className="label-caps" style={{ color: 'var(--muted)', marginBottom: '4px' }}>Low Stock Variants</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '24px', color: 'var(--ember)', fontWeight: 600 }}>{loading ? '-' : lowStockProducts}</p>
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '14px', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--cream-high)' }}>
              <th style={{ padding: '16px 24px', color: 'var(--muted)', fontWeight: 600 }}>Product Name</th>
              <th style={{ padding: '16px 24px', color: 'var(--muted)', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '16px 24px', color: 'var(--muted)', fontWeight: 600, textAlign: 'right' }}>Stock Level</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} style={{ padding: '32px', textAlign: 'center', color: 'var(--muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Loading Inventory...
                </td>
              </tr>
            ) : products.map((item) => {
              const status = item.stock > 5 ? 'In Stock' : item.stock > 0 ? 'Low Stock' : 'Out of Stock';
              
              return (
                <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '16px 24px' }}>
                    <Link href={`/admin/products`} style={{ color: 'var(--ember)', textDecoration: 'none', fontWeight: 500 }}>
                      {item.name}
                    </Link>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <span className="label-caps" style={{ 
                      padding: '4px 8px', 
                      fontSize: '9px',
                      background: status === 'In Stock' ? 'rgba(76,175,80,0.1)' : status === 'Low Stock' ? 'rgba(255,152,0,0.1)' : 'rgba(244,67,54,0.1)',
                      color: status === 'In Stock' ? 'var(--success)' : status === 'Low Stock' ? '#f57c00' : 'var(--error)',
                    }}>
                      {status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px' }}>
                      <input 
                        type="number" 
                        defaultValue={item.stock} 
                        id={`stock-${item.id}`}
                        style={{ width: '80px', padding: '8px', border: '1px solid var(--border-color)', background: 'var(--cream-high)', outline: 'none', textAlign: 'right' }} 
                      />
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: '8px 16px', fontSize: '10px', opacity: updatingId === item.id ? 0.5 : 1 }}
                        disabled={updatingId === item.id}
                        onClick={() => {
                          const val = parseInt((document.getElementById(`stock-${item.id}`) as HTMLInputElement).value, 10);
                          if (!isNaN(val)) updateStock(item.id, val);
                        }}
                      >
                        {updatingId === item.id ? 'Saving...' : 'Update'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

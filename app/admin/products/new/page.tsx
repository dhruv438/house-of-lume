'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function AdminNewProductPage() {
  const router = useRouter();
  const supabase = createClient();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    original_price: '',
    stock: '',
    scent_family: '',
    description: '',
    image: '',
    category_id: '',
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase.from('categories').select('*').order('name');
      if (data) {
        setCategories(data);
        if (data.length > 0) {
          setFormData(prev => ({ ...prev, category_id: data[0].id }));
        }
      }
    };
    fetchCategories();
  }, []);

  const handleSaveProduct = async () => {
    if (!formData.name || !formData.price || !formData.stock) {
      alert('Please fill in Product Name, Price, and Stock.');
      return;
    }

    setLoading(true);

    const slug = formData.name.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const payload = {
      name: formData.name,
      slug: slug,
      description: formData.description,
      price: Number(formData.price),
      original_price: formData.original_price ? Number(formData.original_price) : null,
      stock: Number(formData.stock),
      image: formData.image || '/product-1.png',
      images: [formData.image || '/product-1.png'],
      scent_family: formData.scent_family,
      category_id: formData.category_id || null,
      is_active: true,
    };

    const { error } = await supabase
      .from('products')
      .insert([payload]);

    setLoading(false);

    if (error) {
      alert('Error saving product: ' + error.message);
    } else {
      router.push('/admin/products');
    }
  };

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/admin/products" style={{ color: 'var(--muted)', display: 'flex', alignItems: 'center', transition: 'color 0.2s ease' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Add New Product</h1>
        </div>
        <button 
          onClick={handleSaveProduct} 
          className="btn btn-primary" 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}
          disabled={loading}
        >
          <Save size={16} /> {loading ? 'Saving...' : 'Save Product'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>General Information</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Product Title</label>
                <input 
                  type="text" 
                  placeholder="e.g., Golden Oud Pillar" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                />
              </div>
              
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Description</label>
                <textarea 
                  rows={5} 
                  placeholder="Describe the product..." 
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none', resize: 'vertical' }} 
                />
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Media & Category</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '24px' }}>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Product Image URL</label>
                <input 
                  type="text" 
                  placeholder="e.g., /product-1.png" 
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                />
              </div>
              
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Category</label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }}
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Scent Profile</label>
                <input 
                  type="text" 
                  placeholder="e.g., Oud & Amber" 
                  value={formData.scent_family}
                  onChange={(e) => setFormData({ ...formData, scent_family: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Pricing</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Price (₹)</label>
                <input 
                  type="number" 
                  placeholder="0.00" 
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                />
              </div>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Compare at Price (₹)</label>
                <input 
                  type="number" 
                  placeholder="0.00" 
                  value={formData.original_price}
                  onChange={(e) => setFormData({ ...formData, original_price: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                />
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Inventory</h2>
            
            <div>
              <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Quantity</label>
              <input 
                type="number" 
                placeholder="0" 
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

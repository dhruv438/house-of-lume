import Link from 'next/link';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

export default async function AdminEditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  // Mock data
  const product = {
    id: resolvedParams.id,
    title: 'Golden Oud Pillar',
    description: 'A rich, smoky oud blended with warm amber and sandalwood. Hand-poured in a gold-dipped pillar mold using 100% soy wax.',
    price: 8.49,
    compare_price: 12.00,
    stock: 24,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400'
  };

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/admin/products" style={{ color: 'var(--muted)', display: 'flex', alignItems: 'center', transition: 'color 0.2s ease' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Edit Product</h1>
        </div>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Save size={16} /> Save Changes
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
                <input type="text" defaultValue={product.title} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} />
              </div>
              
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Description</label>
                <textarea rows={5} defaultValue={product.description} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Media</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '16px', marginBottom: '24px' }}>
              <div style={{ position: 'relative', aspectRatio: '1', border: '1px solid var(--gold)' }}>
                <Image src={product.image} alt={product.title} fill style={{ objectFit: 'cover' }} />
              </div>
            </div>

            <div style={{ border: '1px dashed var(--border-color)', padding: '48px', textAlign: 'center', background: 'var(--cream)' }}>
              <ImageIcon size={32} color="var(--muted)" style={{ margin: '0 auto 16px' }} />
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--charcoal)', marginBottom: '16px' }}>Drag and drop images here, or click to browse</p>
              <button className="btn btn-outline" style={{ padding: '8px 16px' }}>Add Files</button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Pricing</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Price</label>
                <input type="number" defaultValue={product.price} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} />
              </div>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Compare at Price</label>
                <input type="number" defaultValue={product.compare_price} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} />
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Inventory</h2>
            
            <div>
              <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Quantity</label>
              <input type="number" defaultValue={product.stock} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

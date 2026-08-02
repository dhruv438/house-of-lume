'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Check, Info, Trash2, X } from 'lucide-react';
import Button from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/hooks/useCart';
import { useRouter } from 'next/navigation';
import { Product } from '@/types/product';

export default function BundleBuilderPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [discountRate, setDiscountRate] = useState(0.15); // Default 15%
  
  const [activeProduct, setActiveProduct] = useState<any>(null);
  const [selectedScent, setSelectedScent] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  const router = useRouter();
  const { addItem } = useCart();

  const MIN_ITEMS = 4;
  const MAX_ITEMS = 6;

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();
      
      // Fetch Products
      const { data: productsData } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true);
      
      setProducts(productsData || []);

      // Fetch Bundle Discount
      const { data: settingsData } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'bundle_discount_rate')
        .single();
      
      if (settingsData && settingsData.value) {
        setDiscountRate(parseInt(settingsData.value, 10) / 100);
      }

      setLoading(false);
    };
    fetchData();
  }, []);

  const openVariantModal = (product: any) => {
    if (selectedItems.length >= MAX_ITEMS) return;
    
    const hasScents = product.scent_notes && product.scent_notes.length > 0;
    const hasColors = product.colors && product.colors.length > 0;
    
    // If the product has NO variants, add it immediately!
    if (!hasScents && !hasColors) {
      setSelectedItems([...selectedItems, { ...product }]);
      return;
    }
    
    // Otherwise, open the modal with whatever options exist
    if (hasScents) setSelectedScent(product.scent_notes[0]);
    else setSelectedScent('');
    
    if (hasColors) setSelectedColor(product.colors[0]);
    else setSelectedColor('');
    
    setActiveProduct({ ...product, scentOptions: product.scent_notes || [], colorOptions: product.colors || [] });
  };

  const confirmVariantSelection = () => {
    if (!activeProduct) return;
    
    const itemToAdd: any = { ...activeProduct };
    if (activeProduct.colorOptions.length > 0) itemToAdd.selectedColor = selectedColor;
    if (activeProduct.scentOptions.length > 0) itemToAdd.selectedScent = selectedScent;
    
    setSelectedItems([...selectedItems, itemToAdd]);
    setActiveProduct(null);
  };

  const handleRemove = (index: number) => {
    const newItems = [...selectedItems];
    newItems.splice(index, 1);
    setSelectedItems(newItems);
  };

  const subtotal = selectedItems.reduce((acc, item) => acc + item.price, 0);
  const isEligible = selectedItems.length >= MIN_ITEMS;
  const total = isEligible ? subtotal * (1 - discountRate) : subtotal;

  const handleAddToCart = () => {
    if (!isEligible) return;

    // Create a virtual bundle product
    const bundleProduct: any = {
      id: `custom-bundle-${Date.now()}`,
      name: `Custom ${selectedItems.length}-Piece Bundle`,
      price: Math.round(total),
      stock: 99,
      image: selectedItems[0]?.image || '/placeholder.png'
    };

    // Concatenate all choices into the variant string
    const variantsString = selectedItems
      .map((item, i) => `[${i+1}] ${item.name} ${[item.selectedColor, item.selectedScent].filter(Boolean).length > 0 ? '(' + [item.selectedColor, item.selectedScent].filter(Boolean).join(', ') + ')' : ''}`)
      .join('  |  ');

    addItem(bundleProduct, 1, variantsString, 'Curated Bundle');
    router.push('/cart');
  };

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      
      {/* Header */}
      <div className="container-wide" style={{ paddingTop: '120px', textAlign: 'center', marginBottom: '80px' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>Curate Your Bundle</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: 'var(--ember)', marginBottom: '24px' }}>
          Build Your Set
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--muted)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.6 }}>
          Select {MIN_ITEMS} to {MAX_ITEMS} signature candles and enjoy {Math.round(discountRate * 100)}% off your curated set.
        </p>
      </div>

      <div className="container-wide bundle-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '80px' }}>
        
        {/* Left: Product Selection */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Select Fragrances</h2>
            <span className="label-caps" style={{ color: 'var(--muted)' }}>
              {loading ? '...' : products.length} Available
            </span>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '64px', color: 'var(--muted)' }}>Loading products...</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '24px' }}>
              {products.map((product) => {
                // Check how many of THIS product are already in the bundle
                const countInBundle = selectedItems.filter(i => i.id === product.id).length;
                const isMaxxedOut = selectedItems.length >= MAX_ITEMS;

                return (
                  <div 
                    key={product.id} 
                    style={{ 
                      cursor: isMaxxedOut ? 'not-allowed' : 'pointer', 
                      padding: '16px',
                      background: countInBundle > 0 ? 'var(--cream-high)' : 'var(--white)',
                      border: `1px solid ${countInBundle > 0 ? 'var(--gold)' : 'var(--border-color)'}`,
                      transition: 'all 0.2s ease',
                      position: 'relative',
                      opacity: isMaxxedOut ? 0.6 : 1
                    }}
                    className={isMaxxedOut ? '' : 'product-box'}
                    onClick={() => openVariantModal(product)}
                  >
                    <div style={{ position: 'relative', aspectRatio: '1/1', background: 'var(--cream-high)', marginBottom: '16px', overflow: 'hidden' }}>
                      <Image src={product.image || '/placeholder.png'} alt={product.name} fill style={{ objectFit: 'cover' }} />
                      {countInBundle > 0 && (
                        <div style={{ position: 'absolute', top: '8px', right: '8px', background: 'var(--gold)', color: 'var(--ember)', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '12px', fontWeight: 600 }}>
                          {countInBundle}
                        </div>
                      )}
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', color: 'var(--ember)', marginBottom: '4px' }}>{product.name}</h3>
                      <p className="label-caps" style={{ color: 'var(--muted)' }}>₹{formatPrice(product.price)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Sticky Summary */}
        <div>
          <div style={{ position: 'sticky', top: '120px', background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginBottom: '32px' }}>Your Bundle</h3>
            
            {/* Slots */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid var(--border-color)' }}>
              {selectedItems.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <div style={{ width: '64px', height: '80px', background: 'var(--cream-container)', border: '1px solid var(--border-color)', position: 'relative', display: 'flex', alignItems: 'center', justifyItems: 'center', flexShrink: 0 }}>
                    <Image src={item.image || '/placeholder.png'} alt={item.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', lineHeight: 1.1, marginBottom: '4px' }}>{item.name}</p>
                    
                    {(item.selectedColor || item.selectedScent) && (
                      <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '9px', marginBottom: '4px' }}>
                        {[item.selectedColor, item.selectedScent].filter(Boolean).join(' • ')}
                      </p>
                    )}
                    
                    <p className="label-caps" style={{ color: 'var(--ember)', fontSize: '10px' }}>₹{formatPrice(item.price)}</p>
                  </div>
                  <button onClick={() => handleRemove(i)} style={{ color: 'var(--muted)', transition: 'color 0.2s', background: 'none', border: 'none', cursor: 'pointer' }} className="hover-red">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {/* Empty Slots visually showing how many they CAN still add */}
              {[...Array(MAX_ITEMS - selectedItems.length)].map((_, i) => (
                <div key={`empty-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '16px', opacity: 0.5 }}>
                  <div style={{ width: '64px', height: '80px', background: 'var(--cream-container)', border: '1px dashed var(--border-color)', position: 'relative', display: 'flex', alignItems: 'center', justifyItems: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--muted)', margin: 'auto' }}>+</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontStyle: 'italic', fontSize: '13px', color: 'var(--muted)' }}>
                      {selectedItems.length + i < MIN_ITEMS ? `Add item ${selectedItems.length + i + 1} (Required)` : 'Optional item'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing Summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px', fontSize: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ember-muted)' }}>
                <span>Subtotal</span>
                <span>₹{formatPrice(subtotal)}</span>
              </div>
              {isEligible && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gold-dark)', fontWeight: 600 }}>
                  <span>Bundle Discount ({Math.round(discountRate * 100)}%)</span>
                  <span>-₹{formatPrice(Math.round(subtotal * discountRate))}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ember)', fontWeight: 600, fontSize: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
                <span>Total</span>
                <span>₹{formatPrice(Math.round(total))}</span>
              </div>
            </div>

            {/* CTA */}
            <Button 
              variant="primary" 
              fullWidth 
              onClick={handleAddToCart}
              disabled={!isEligible}
              style={{ opacity: isEligible ? 1 : 0.5, cursor: isEligible ? 'pointer' : 'not-allowed' }}
            >
              {isEligible ? 'Add Bundle to Cart' : `Select ${MIN_ITEMS - selectedItems.length} more item${MIN_ITEMS - selectedItems.length > 1 ? 's' : ''}`}
            </Button>

            {!isEligible && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginTop: '16px', color: 'var(--muted)' }}>
                <Info size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '12px', lineHeight: 1.5 }}>Add at least {MIN_ITEMS} items to unlock the {Math.round(discountRate * 100)}% bundle discount. You can add up to {MAX_ITEMS}.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Variant Selection Modal */}
      {activeProduct && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div style={{ background: 'var(--white)', width: '100%', maxWidth: '400px', borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: '200px' }}>
              <Image src={activeProduct.image || '/placeholder.png'} alt={activeProduct.name} fill style={{ objectFit: 'cover' }} />
              <button onClick={() => setActiveProduct(null)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'var(--white)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '32px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>{activeProduct.name}</h3>
              
              {activeProduct.colorOptions?.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '12px' }}>Select Color</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {activeProduct.colorOptions.map((color: string) => (
                      <button 
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        style={{ 
                          padding: '8px 16px', 
                          background: selectedColor === color ? 'var(--ember)' : 'var(--cream)',
                          color: selectedColor === color ? 'var(--white)' : 'var(--ember)',
                          border: `1px solid ${selectedColor === color ? 'var(--ember)' : 'var(--border-color)'}`,
                          borderRadius: '999px',
                          fontSize: '13px',
                          cursor: 'pointer'
                        }}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeProduct.scentOptions?.length > 0 && (
                <div style={{ marginBottom: '32px' }}>
                  <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '12px' }}>Select Scent</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {activeProduct.scentOptions.map((scent: string) => (
                      <button 
                        key={scent}
                        onClick={() => setSelectedScent(scent)}
                        style={{ 
                          padding: '8px 16px', 
                          background: selectedScent === scent ? 'var(--ember)' : 'var(--cream)',
                          color: selectedScent === scent ? 'var(--white)' : 'var(--ember)',
                          border: `1px solid ${selectedScent === scent ? 'var(--ember)' : 'var(--border-color)'}`,
                          borderRadius: '999px',
                          fontSize: '13px',
                          cursor: 'pointer'
                        }}
                      >
                        {scent}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <Button variant="primary" fullWidth onClick={confirmVariantSelection}>
                Add to Bundle
              </Button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .product-box:hover {
          border-color: var(--gold) !important;
        }
        .hover-red:hover {
          color: var(--error) !important;
        }
        @media (max-width: 1024px) {
          .bundle-layout {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}

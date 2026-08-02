'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Minus, Plus } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import Button from '@/components/ui/Button';
import { Product } from '@/types/product';

const COLOR_MAP: Record<string, string> = {
  'sky blue': '#87CEEB',
  'baby pink': '#F4C2C2',
  'lilac': '#C8A2C8',
  'lavender': '#E6E6FA',
  'teal': '#008080',
  'mint': '#98FF98',
  'peach': '#FFE5B4',
  'rose gold': '#B76E79',
  'burgundy': '#800020',
  'navy blue': '#000080',
  'mustard': '#FFDB58',
  'olive': '#808000',
  'rust': '#B7410E',
  'charcoal': '#36454F',
  'cream': '#FFFDD0',
  'beige': '#F5F5DC',
  'ivory': '#FFFFF0',
  'off white': '#F8F8FF',
  'blush': '#DE5D83',
  'sage': '#BCB88A',
  'terracotta': '#E2725B',
  'magenta': '#FF00FF',
  'cyan': '#00FFFF',
  'emerald': '#50C878',
  'ruby': '#E0115F',
  'sapphire': '#0F52BA',
  'amethyst': '#9966CC',
};

// Helper function to get valid CSS color
const getCssColor = (colorName: string) => {
  const normalized = colorName.toLowerCase().trim();
  if (COLOR_MAP[normalized]) return COLOR_MAP[normalized];
  // Fallback: remove spaces to see if it matches a CSS keyword (like 'lightblue')
  return normalized.replace(/\s+/g, '');
};

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  // Use arrays directly from the product object
  const availableColors = product.colors || [];
  const availableScents = product.scentNotes || [];

  // States
  const [selectedColor, setSelectedColor] = useState<string | null>(availableColors[0] || null);
  const [selectedScent, setSelectedScent] = useState<string | null>(availableScents[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const { addItem } = useCart();

  // Reset quantity if selection changes
  useEffect(() => {
    setQuantity(1);
  }, [selectedColor, selectedScent]);

  const currentStock = product.stock;

  const handleAddToCart = async () => {
    if (adding || currentStock <= 0) return;

    // Ensure they select options if available
    if (availableColors.length > 0 && !selectedColor) return;
    if (availableScents.length > 0 && !selectedScent) return;

    setAdding(true);
    // Pass strings directly instead of a variant object
    addItem(product, quantity, selectedScent || undefined, selectedColor || undefined);
    setTimeout(() => setAdding(false), 1000);
  };

  const isGlobalOutOfStock = currentStock <= 0;

  if (isGlobalOutOfStock) {
    return <div className="py-4 text-center border border-gray-200 text-foreground/50 text-xs font-montserrat uppercase tracking-widest">Out of Stock</div>;
  }

  return (
    <div className="space-y-8">
      {/* Dynamic Availability Display */}
      <div style={{ marginBottom: '20px' }}>
        <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginBottom: '8px' }}>Availability</p>
        <p style={{ color: currentStock <= 5 && currentStock > 0 ? 'var(--gold-dark)' : 'var(--ember)' }}>
          {currentStock <= 5 ? `Only ${currentStock} left` : 'In Stock'}
        </p>
      </div>

      {/* Variant Selectors */}
      <div className="space-y-6">
        {availableColors.length > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <label style={{ fontSize: '11px', fontWeight: 600, color: '#000', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '16px' }}>
              Color
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {availableColors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Select color ${color}`}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: getCssColor(color),
                    border: '1px solid #e5e5e5',
                    outline: selectedColor === color ? '1px solid #000' : 'none',
                    outlineOffset: '2px',
                    cursor: 'pointer',
                    boxShadow: getCssColor(color) === 'white' || getCssColor(color) === '#ffffff' ? 'inset 0 0 0 1px #eee' : 'none',
                    padding: 0
                  }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}

        {availableScents.length > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <label style={{ fontSize: '11px', fontWeight: 600, color: '#000', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '16px' }}>
              Scent Note
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {availableScents.map((scent, index) => (
                <button
                  key={scent}
                  onClick={() => setSelectedScent(scent)}
                  style={{
                    padding: '12px 24px',
                    fontSize: '12px',
                    color: selectedScent === scent ? '#000' : '#666',
                    background: 'transparent',
                    border: '1px solid #e5e5e5',
                    borderLeftWidth: index === 0 ? '1px' : '0px',
                    borderColor: selectedScent === scent ? '#000' : '#e5e5e5',
                    cursor: 'pointer',
                    position: 'relative',
                    zIndex: selectedScent === scent ? 1 : 0
                  }}
                >
                  {scent}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '20px', marginTop: '48px', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', border: '1px solid #e5e5e5', height: '48px' }}>
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={currentStock <= 0}
            style={{ padding: '0 16px', background: 'none', border: 'none', cursor: currentStock > 0 ? 'pointer' : 'not-allowed', color: '#000', opacity: currentStock > 0 ? 1 : 0.5 }}
          >
            <Minus size={14} strokeWidth={1} />
          </button>
          <div style={{ width: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontSize: '13px' }}>
            {quantity}
          </div>
          <button
            onClick={() => setQuantity(Math.min(currentStock, quantity + 1))}
            disabled={currentStock <= 0 || quantity >= currentStock}
            style={{ padding: '0 16px', background: 'none', border: 'none', cursor: currentStock > 0 && quantity < currentStock ? 'pointer' : 'not-allowed', color: '#000', opacity: currentStock > 0 && quantity < currentStock ? 1 : 0.5 }}
          >
            <Plus size={14} strokeWidth={1} />
          </button>
        </div>
        <button
          disabled={currentStock <= 0}
          onClick={handleAddToCart}
          style={{
            flex: 1,
            background: '#fff',
            color: '#000',
            border: '1px solid #000',
            borderLeft: '1px solid #000',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontSize: '11px',
            fontWeight: 600,
            cursor: currentStock > 0 ? 'pointer' : 'not-allowed',
            height: '48px',
            transition: 'background 0.2s',
            position: 'relative'
          }}
          onMouseEnter={(e) => currentStock > 0 && (e.currentTarget.style.background = '#f5f5f5')}
          onMouseLeave={(e) => (e.currentTarget.style.background = '#fff')}
        >
          {/* Decorative left line extending out removed as per user request */}
          {adding ? 'ADDED' : currentStock <= 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
        </button>
      </div>
    </div>
  );
}

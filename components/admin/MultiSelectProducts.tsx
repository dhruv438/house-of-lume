'use client';

import { useState } from 'react';
import { Plus, X, Save } from 'lucide-react';
import { useFormStatus } from 'react-dom';

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      disabled={pending}
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '8px', 
        padding: '8px 16px', 
        background: 'var(--ember)', 
        color: 'var(--white)', 
        border: 'none', 
        cursor: pending ? 'not-allowed' : 'pointer',
        opacity: pending ? 0.7 : 1,
        fontFamily: 'var(--font-display)',
        fontSize: '14px'
      }}
    >
      <Save size={16} /> {pending ? 'Saving...' : 'Save'}
    </button>
  );
}

interface MultiSelectProductsProps {
  name: string;
  label: string;
  description: string;
  products: { id: string; name: string }[];
  initialSelectedIds: string[];
}

export default function MultiSelectProducts({
  name,
  label,
  description,
  products,
  initialSelectedIds,
}: MultiSelectProductsProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelectedIds);
  const [selectedValue, setSelectedValue] = useState<string>('');

  const maxProducts = 6;

  const handleAdd = () => {
    if (!selectedValue) return;
    if (selectedIds.includes(selectedValue)) {
      alert('Product is already added.');
      return;
    }
    if (selectedIds.length >= maxProducts) {
      alert(`You can only add up to ${maxProducts} products in this section.`);
      return;
    }
    setSelectedIds([...selectedIds, selectedValue]);
    setSelectedValue('');
  };

  const handleRemove = (id: string) => {
    setSelectedIds(selectedIds.filter(v => v !== id));
  };

  const availableProducts = products.filter(p => !selectedIds.includes(p.id));

  return (
    <div style={{ marginBottom: '32px', background: 'var(--cream)', padding: '24px', border: '1px solid var(--border-color)' }}>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', marginBottom: '8px' }}>
        {label}
      </label>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '16px' }}>
        {description} (Maximum {maxProducts} products)
      </p>
      
      <input type="hidden" name={name} value={selectedIds.join(',')} />

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <select 
          value={selectedValue}
          onChange={(e) => setSelectedValue(e.target.value)}
          style={{ flex: 1, padding: '10px', border: '1px solid var(--border-color)', outline: 'none', fontFamily: 'var(--font-body)' }}
        >
          <option value="">-- Select a product to add --</option>
          {availableProducts.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <button 
          type="button" 
          onClick={handleAdd}
          disabled={selectedIds.length >= maxProducts || !selectedValue}
          style={{ 
            padding: '10px 16px', 
            background: selectedIds.length >= maxProducts || !selectedValue ? 'var(--border-color)' : 'var(--gold-dark)', 
            color: 'var(--white)', 
            border: 'none', 
            cursor: selectedIds.length >= maxProducts || !selectedValue ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Plus size={16} /> Add
        </button>
      </div>

      {/* Selected Products List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
        {selectedIds.length === 0 ? (
          <div style={{ padding: '12px', background: 'var(--white)', border: '1px dashed var(--border-color)', color: 'var(--muted)', fontSize: '14px', textAlign: 'center' }}>
            No products selected.
          </div>
        ) : (
          selectedIds.map((id, index) => {
            const product = products.find(p => p.id === id);
            return (
              <div key={id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--white)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '14px', color: 'var(--ember)' }}>
                  <span style={{ color: 'var(--muted)', marginRight: '8px' }}>{index + 1}.</span> 
                  {product?.name || 'Unknown Product'}
                </span>
                <button 
                  type="button" 
                  onClick={() => handleRemove(id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'red', display: 'flex', alignItems: 'center' }}
                  title="Remove product"
                >
                  <X size={16} />
                </button>
              </div>
            );
          })
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
        <span style={{ fontSize: '12px', color: selectedIds.length >= maxProducts ? 'red' : 'var(--muted)' }}>
          {selectedIds.length} / {maxProducts} products selected
        </span>
        <SaveButton />
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Search } from 'lucide-react';

interface ProductFiltersProps {
  totalResults: number;
}

export default function ProductFilters({ totalResults }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const selectedCategory = searchParams.get('category') || '';
  const selectedColor = searchParams.get('color') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const initialQuery = searchParams.get('query') || '';

  const [categories, setCategories] = useState<{id: string; name: string}[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  useEffect(() => {
    async function fetchCategories() {
      const supabase = createClient();
      const { data } = await supabase.from('categories').select('id, name').order('name');
      if (data) setCategories(data);
    }
    fetchCategories();
  }, []);

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    handleFilterChange('query', searchQuery.trim());
  };

  const colors = ['White', 'Black', 'Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'Brown'];

  return (
    <div className="product-filters-container">
      
      {/* Filters */}
      <div className="filters-group">
        
        {/* Category Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999' }}>Category:</span>
          <select 
            value={selectedCategory} 
            onChange={(e) => handleFilterChange('category', e.target.value)}
            style={{ padding: '6px 12px', fontSize: '12px', border: '1px solid #e5e5e5', outline: 'none', background: 'transparent' }}
          >
            <option value="">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Color Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999' }}>Color:</span>
          <select 
            value={selectedColor} 
            onChange={(e) => handleFilterChange('color', e.target.value)}
            style={{ padding: '6px 12px', fontSize: '12px', border: '1px solid #e5e5e5', outline: 'none', background: 'transparent' }}
          >
            <option value="">All Colors</option>
            {colors.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Price Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999' }}>Max Price:</span>
          <select 
            value={maxPrice} 
            onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
            style={{ padding: '6px 12px', fontSize: '12px', border: '1px solid #e5e5e5', outline: 'none', background: 'transparent' }}
          >
            <option value="">Any Price</option>
            <option value="500">Under ₹ 500</option>
            <option value="1000">Under ₹ 1,000</option>
            <option value="2000">Under ₹ 2,000</option>
            <option value="5000">Under ₹ 5,000</option>
          </select>
        </div>

      </div>

      <div className="search-group">
        {/* Search */}
        <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '6px 12px',
              fontSize: '12px',
              border: '1px solid #e5e5e5',
              borderRight: 'none',
              outline: 'none',
              width: '150px'
            }}
          />
          <button type="submit" style={{ padding: '6px 10px', background: '#b48a66', border: '1px solid #b48a66', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Search size={14} />
          </button>
        </form>

        {/* Result Count */}
        <span style={{ fontSize: '12px', color: '#999' }}>
          Showing 01-{totalResults} of {totalResults} Result{totalResults !== 1 ? 's' : ''}
        </span>
      </div>

      <style>{`
        .product-filters-container {
          background: #fff;
          padding: 16px 24px;
          border: 1px solid #f0f0f0;
          margin-bottom: 32px;
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          align-items: center;
          justify-content: space-between;
        }
        .filters-group {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }
        .search-group {
          display: flex;
          gap: 24px;
          align-items: center;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .product-filters-container {
            padding: 12px 16px;
            gap: 16px;
            flex-direction: column;
            align-items: stretch;
            border-left: none;
            border-right: none;
            margin-left: -24px;
            margin-right: -24px;
            margin-bottom: 24px;
          }
          .filters-group {
            flex-direction: row;
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            align-items: center;
            gap: 10px;
            padding-bottom: 4px;
            width: calc(100% + 32px);
            padding-left: 16px;
            padding-right: 16px;
            margin-left: -16px;
            margin-right: -16px;
          }
          .filters-group::-webkit-scrollbar {
            display: none;
          }
          .filters-group > div {
            width: auto;
            flex-shrink: 0;
            background: #fff;
            border: 1px solid #e5e5e5;
            border-radius: 20px;
            padding: 6px 16px;
            display: flex;
            align-items: center;
            gap: 4px;
          }
          .filters-group > div > span {
            display: none;
          }
          .filters-group > div > select {
            border: none !important;
            padding: 0 !important;
            font-size: 13px !important;
            font-weight: 500;
            color: #333;
            background: transparent !important;
          }
          .search-group {
            order: -1;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            padding-left: 16px;
            padding-right: 16px;
          }
          .search-group form {
            flex: 1;
            display: flex;
            width: 100%;
          }
          .search-group input {
            width: 100% !important;
            border-radius: 20px 0 0 20px;
            padding: 8px 16px !important;
          }
          .search-group button {
            border-radius: 0 20px 20px 0;
            padding: 8px 16px !important;
          }
          .search-group span {
            display: none;
          }
        }
      `}</style>

    </div>
  );
}

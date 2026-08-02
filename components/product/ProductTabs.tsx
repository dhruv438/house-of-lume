'use client';

import { useState } from 'react';
import StarRating from './StarRating';

interface ProductTabsProps {
  productId: string;
  description: string;
  approxWeight?: string | null;
  burnTime?: string | null;
}

export default function ProductTabs({ productId, description, approxWeight, burnTime }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<'DESCRIPTION' | 'DETAILS'>('DESCRIPTION');

  return (
    <div style={{ marginTop: '40px', marginBottom: '40px' }}>
      {/* Tab Headers */}
      <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid #f0f0f0', marginBottom: '32px' }}>
        {['DESCRIPTION', 'DETAILS'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            style={{
              padding: '0 0 16px 0',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab ? '2px solid #000' : '2px solid transparent',
              color: activeTab === tab ? '#000' : '#999',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              cursor: 'pointer',
              transition: 'all 0.2s',
              marginBottom: '-1px'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ minHeight: '150px' }}>
        {activeTab === 'DESCRIPTION' && (
          <div style={{ color: '#666', fontSize: '13px', lineHeight: 1.6 }}>
            {description || 'No description available.'}
          </div>
        )}

        {activeTab === 'DETAILS' && (
          <div style={{ color: '#666', fontSize: '13px', lineHeight: 1.6 }}>
            <ul style={{ paddingLeft: '16px', listStyleType: 'disc' }}>
              {approxWeight && <li style={{ marginBottom: '8px' }}>Weight: {approxWeight}</li>}
              {burnTime && <li style={{ marginBottom: '8px' }}>Burn Time: {burnTime}</li>}
              {!approxWeight && !burnTime && <li>No additional details available.</li>}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

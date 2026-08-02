'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PackageSearch, ArrowRight, Loader2 } from 'lucide-react';
import { trackOrderAction } from '@/app/track-order/actions';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) {
      setError('Please enter an Order ID or Number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await trackOrderAction(orderId.trim());
      if (result.success && result.uuid) {
        router.push(`/orders/${result.uuid}`);
      } else {
        setError('Order not found. Please check your Order Number and try again.');
        setLoading(false);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--cream)', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '64px 40px', maxWidth: '500px', width: '100%', borderRadius: '24px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.02)' }}>
        <div style={{ width: '80px', height: '80px', background: 'var(--cream-high)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
          <PackageSearch size={40} color="var(--gold-dark)" strokeWidth={1.5} />
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '16px' }}>Track Order</h1>
        <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.6, marginBottom: '40px' }}>
          Enter your Order Number (e.g. HOL-2026-123) or your full Order ID below to track the current status of your shipment.
        </p>

        <form onSubmit={handleTrack} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '8px' }}>
              Order ID / Number
            </label>
            <input 
              type="text" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. HOL-2026-123"
              style={{ 
                width: '100%', 
                padding: '16px 20px', 
                background: 'transparent', 
                border: '1px solid var(--border-color)', 
                borderRadius: '12px',
                fontSize: '15px',
                color: 'var(--ember)',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
            />
          </div>

          {error && (
            <div style={{ color: '#ef4444', fontSize: '13px', textAlign: 'left', background: '#fef2f2', padding: '12px 16px', borderRadius: '8px', border: '1px solid #fecaca' }}>
              {error}
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            style={{ 
              width: '100%', 
              background: 'var(--ember)', 
              color: 'var(--white)', 
              padding: '18px 24px', 
              borderRadius: '12px',
              fontSize: '13px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              fontWeight: 600,
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              opacity: loading ? 0.8 : 1,
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => !loading && (e.currentTarget.style.background = 'var(--gold-dark)')}
            onMouseOut={(e) => !loading && (e.currentTarget.style.background = 'var(--ember)')}
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <><ArrowRight size={18} /> Track Now</>}
          </button>
        </form>
      </div>
    </div>
  );
}

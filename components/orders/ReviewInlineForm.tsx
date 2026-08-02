'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import StarRating from '@/components/product/StarRating';

interface ReviewInlineFormProps {
  productId: string;
  userId: string;
}

export default function ReviewInlineForm({ productId, userId }: ReviewInlineFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    
    try {
      const supabase = createClient();
      
      // Check if review already exists
      const { data: existing } = await supabase
        .from('reviews')
        .select('id')
        .eq('product_id', productId)
        .eq('user_id', userId)
        .maybeSingle();

      if (existing) {
        throw new Error('You have already reviewed this product.');
      }

      const { error: submitError } = await supabase.from('reviews').insert([
        {
          product_id: productId,
          user_id: userId,
          rating,
          comment
        }
      ]);

      if (submitError) throw submitError;
      
      setSuccess(true);
      setTimeout(() => setIsOpen(false), 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div style={{ marginTop: '12px', padding: '12px', background: 'var(--success-bg, #eef9f0)', color: 'var(--success-text, #1e4620)', fontSize: '12px', border: '1px solid var(--success-border, #c3e6cb)' }}>
        Thank you for your review!
      </div>
    );
  }

  return (
    <div style={{ marginTop: '12px' }}>
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          style={{
            fontSize: '11px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--ember)',
            background: 'none',
            border: 'none',
            borderBottom: '1px solid var(--ember)',
            padding: 0,
            cursor: 'pointer'
          }}
        >
          Write a Review
        </button>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px', background: 'var(--cream-high)', border: '1px solid var(--border-color)', marginTop: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Rate this item</span>
            <button type="button" onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', color: 'var(--muted)' }}>&times;</button>
          </div>
          
          <select 
            value={rating} 
            onChange={(e) => setRating(Number(e.target.value))}
            style={{ padding: '8px', border: '1px solid var(--border-color)', fontSize: '13px', background: '#fff' }}
          >
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          
          <textarea 
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this product..."
            style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', minHeight: '80px', fontSize: '13px', resize: 'vertical' }}
          />
          
          {error && <p style={{ color: 'red', fontSize: '12px', margin: 0 }}>{error}</p>}
          
          <button 
            type="submit" 
            disabled={submitting}
            style={{ 
              padding: '10px 16px', 
              background: 'var(--ember)', 
              color: 'var(--gold)', 
              border: 'none', 
              fontSize: '11px', 
              fontWeight: 600, 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em', 
              cursor: submitting ? 'not-allowed' : 'pointer',
              alignSelf: 'flex-start'
            }}
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      )}
    </div>
  );
}

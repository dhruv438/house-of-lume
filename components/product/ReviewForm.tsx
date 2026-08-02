'use client';

import { useState, useTransition } from 'react';
import { Star } from 'lucide-react';
import { submitReviewAction } from '@/app/product/[slug]/actions';

interface ReviewFormProps {
  productId: string;
  isLoggedIn: boolean;
  onSuccess: () => void;
}

export default function ReviewForm({ productId, isLoggedIn, onSuccess }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) { setError('Please select a star rating.'); return; }
    setError('');
    const fd = new FormData();
    fd.append('productId', productId);
    fd.append('rating', String(rating));
    fd.append('comment', comment);
    startTransition(async () => {
      const result = await submitReviewAction(fd);
      if (result?.error) setError(result.error);
      else onSuccess();
    });
  };

  if (!isLoggedIn) {
    return (
      <div style={{ marginTop: '24px', padding: '20px', background: '#fafafa', borderRadius: '8px', border: '1px solid #f0f0f0', textAlign: 'center' }}>
        <p style={{ fontSize: '13px', color: '#666' }}>
          <a href="/login" style={{ color: '#000', fontWeight: 600 }}>Log in</a> to leave a review.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '32px', padding: '24px', background: '#fafafa', borderRadius: '12px', border: '1px solid #f0f0f0' }}>
      <h3 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '20px' }}>Write a Review</h3>

      {/* Star Selector */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}
          >
            <Star
              size={24}
              fill={(hovered || rating) >= star ? '#C9A84C' : 'none'}
              color={(hovered || rating) >= star ? '#C9A84C' : '#ccc'}
            />
          </button>
        ))}
      </div>

      {/* Comment */}
      <textarea
        value={comment}
        onChange={e => setComment(e.target.value)}
        placeholder="Share your experience with this product..."
        rows={3}
        style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '13px', fontFamily: 'inherit', resize: 'vertical', outline: 'none', boxSizing: 'border-box', marginBottom: '12px' }}
      />

      {error && <p style={{ color: '#c0392b', fontSize: '12px', marginBottom: '12px' }}>{error}</p>}

      <button
        type="submit"
        disabled={isPending}
        style={{ padding: '12px 28px', background: '#1a0a00', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: isPending ? 'not-allowed' : 'pointer', opacity: isPending ? 0.7 : 1 }}
      >
        {isPending ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}

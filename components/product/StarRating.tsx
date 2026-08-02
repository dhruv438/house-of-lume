import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: number;
  showCount?: boolean;
  count?: number;
  color?: string;
}

export default function StarRating({
  rating,
  maxStars = 5,
  size = 14,
  showCount = false,
  count,
  color = 'var(--gold)',
}: StarRatingProps) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
      <div className="stars" style={{ gap: '2px' }}>
        {Array.from({ length: maxStars }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const partial = !filled && i < rating;
          return (
            <Star
              key={i}
              size={size}
              strokeWidth={1.5}
              style={{
                color: filled || partial ? color : 'var(--cream-highest)',
                fill: filled ? color : partial ? 'url(#half)' : 'none',
              }}
            />
          );
        })}
      </div>
      {showCount && count !== undefined && (
        <span style={{ fontSize: '12px', color: 'var(--muted)', marginLeft: '4px' }}>
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}

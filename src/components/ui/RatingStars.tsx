import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  count?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  max = 5,
  size = 'md',
  showCount = false,
  count,
  interactive = false,
  onRate
}) => {
  const [hoverRating, setHoverRating] = React.useState<number | null>(null);

  const sizeClasses = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const currentVal = hoverRating !== null ? hoverRating : rating;

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, index) => {
          const starValue = index + 1;
          const isFull = currentVal >= starValue;
          const isHalf = !isFull && currentVal >= starValue - 0.5;

          return (
            <button
              type="button"
              key={index}
              disabled={!interactive}
              onClick={() => interactive && onRate && onRate(starValue)}
              onMouseEnter={() => interactive && setHoverRating(starValue)}
              onMouseLeave={() => interactive && setHoverRating(null)}
              className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform p-0.5' : 'cursor-default'}`}
              aria-label={`Rate ${starValue} stars`}
            >
              <Star
                className={`${sizeClasses[size]} ${
                  isFull
                    ? 'fill-[#D4AF37] text-[#D4AF37]'
                    : isHalf
                    ? 'fill-[#EFD28D] text-[#D4AF37]'
                    : 'fill-transparent text-[#E8D5C4]'
                } transition-colors`}
              />
            </button>
          );
        })}
      </div>
      {showCount && (
        <span className="text-xs text-[#7D7468] font-medium ml-0.5">
          {rating.toFixed(1)} {count !== undefined ? `(${count})` : ''}
        </span>
      )}
    </div>
  );
};

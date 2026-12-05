import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RatingStarsProps {
  rating: number;
  className?: string;
}

/**
 * Displays a lime star icon and formatted numeric product rating.
 */
export function RatingStars({ rating, className }: RatingStarsProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-caption font-semibold text-text-primary',
        className,
      )}
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      <Star className="size-3.5 fill-rating text-rating" aria-hidden="true" />
      <span>{rating.toFixed(1)}</span>
    </span>
  );
}

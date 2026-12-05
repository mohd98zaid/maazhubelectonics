import { getDiscountPercent } from '@/lib/productService';
import { formatINR } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface PriceTagProps {
  price: number;
  oldPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  showDiscountBadge?: boolean;
  className?: string;
}

/**
 * Displays formatted INR currency with optional compare-at strike-through price and discount percent.
 */
export function PriceTag({
  price,
  oldPrice,
  size = 'md',
  showDiscountBadge = true,
  className,
}: PriceTagProps) {
  const discount = getDiscountPercent(price, oldPrice);

  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
      <span
        className={cn(
          'font-bold text-text-primary',
          size === 'lg' ? 'text-h1' : size === 'sm' ? 'text-sm' : 'text-base',
        )}
      >
        {formatINR(price)}
      </span>
      {oldPrice && oldPrice > price ? (
        <span className="text-caption text-text-muted line-through">
          {formatINR(oldPrice)}
        </span>
      ) : null}
      {showDiscountBadge && discount ? (
        <span className="text-caption font-semibold text-lime">
          ({discount}% off)
        </span>
      ) : null}
    </div>
  );
}

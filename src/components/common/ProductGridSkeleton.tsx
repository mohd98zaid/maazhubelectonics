import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export interface ProductGridSkeletonProps {
  count?: number;
  className?: string;
}

/**
 * Responsive 2-column mobile / 4-column desktop skeleton placeholder grid for loading states.
 */
export function ProductGridSkeleton({
  count = 8,
  className,
}: ProductGridSkeletonProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4',
        className,
      )}
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="space-y-3 rounded-card border border-border bg-surface p-3 sm:p-4"
        >
          <Skeleton className="aspect-[4/3] w-full rounded-input bg-surface-raised" />
          <Skeleton className="h-4 w-3/4 bg-surface-raised" />
          <Skeleton className="h-3 w-full bg-surface-raised" />
          <div className="flex items-center justify-between pt-1">
            <Skeleton className="h-4 w-20 bg-surface-raised" />
            <Skeleton className="h-4 w-10 bg-surface-raised" />
          </div>
        </div>
      ))}
    </div>
  );
}

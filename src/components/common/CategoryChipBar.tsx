import { cn } from '@/lib/utils';
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/types/store';

export interface CategoryChipBarProps {
  selectedCategory: 'All' | ProductCategory;
  counts: Record<'All' | ProductCategory, number>;
  onSelect: (category: 'All' | ProductCategory) => void;
  className?: string;
}

/**
 * Horizontal pill chip selector showing All Products and each category with live counts.
 */
export function CategoryChipBar({
  selectedCategory,
  counts,
  onSelect,
  className,
}: CategoryChipBarProps) {
  const categories: Array<'All' | ProductCategory> = [
    'All',
    ...PRODUCT_CATEGORIES,
  ];

  return (
    <div
      className={cn('flex flex-wrap items-center gap-2.5', className)}
      role="group"
      aria-label="Filter by category"
    >
      {categories.map((category) => {
        const isActive = selectedCategory === category;
        const label = category === 'All' ? 'All Products' : category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            aria-pressed={isActive}
            className={cn(
              'inline-flex min-h-11 items-center gap-1.5 rounded-pill border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9',
              isActive
                ? 'border-lime bg-surface-raised text-lime'
                : 'border-border bg-surface text-text-secondary hover:border-text-muted hover:text-text-primary',
            )}
          >
            <span>{label}</span>
            <span className="text-caption opacity-80">({counts[category]})</span>
          </button>
        );
      })}
    </div>
  );
}

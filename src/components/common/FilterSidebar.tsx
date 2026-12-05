import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import {
  PRICE_RANGE_OPTIONS,
  type PriceRangeKey,
  type ProductFilterState,
} from '@/lib/productFilters';
import { cn } from '@/lib/utils';
import {
  PRODUCT_CATEGORIES,
  STOCK_STATUSES,
  type ProductCategory,
  type StockStatus,
} from '@/types/store';

export interface FilterSidebarProps {
  filters: ProductFilterState;
  availableBrands: string[];
  categoryCounts: Record<'All' | ProductCategory, number>;
  brandCounts: Record<string, number>;
  onChange: (next: ProductFilterState) => void;
  onClearAll: () => void;
  className?: string;
}

/**
 * Filter sidebar for category, brand, INR price range, and stock availability.
 */
export function FilterSidebar({
  filters,
  availableBrands,
  categoryCounts,
  brandCounts,
  onChange,
  onClearAll,
  className,
}: FilterSidebarProps) {
  const toggleCategory = (category: ProductCategory) => {
    const exists = filters.categories.includes(category);
    onChange({
      ...filters,
      categories: exists
        ? filters.categories.filter((c) => c !== category)
        : [...filters.categories, category],
    });
  };

  const toggleBrand = (brand: string) => {
    const exists = filters.brands.includes(brand);
    onChange({
      ...filters,
      brands: exists
        ? filters.brands.filter((b) => b !== brand)
        : [...filters.brands, brand],
    });
  };

  const toggleAvailability = (status: StockStatus) => {
    const exists = filters.availability.includes(status);
    onChange({
      ...filters,
      availability: exists
        ? filters.availability.filter((s) => s !== status)
        : [...filters.availability, status],
    });
  };

  return (
    <aside
      aria-label="Product filters"
      className={cn(
        'rounded-card border border-border bg-surface p-5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-text-primary">Filters</h2>
        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex min-h-11 items-center rounded-pill px-2 text-caption font-medium text-text-secondary underline-offset-4 hover:text-lime hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-8"
        >
          Clear All
        </button>
      </div>

      <Separator className="my-4 bg-border" />

      <div className="space-y-6">
        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-text-primary">
            Category
          </legend>
          <div className="space-y-2 pt-1">
            {PRODUCT_CATEGORIES.map((category) => {
              const checked = filters.categories.includes(category);
              const id = `filter-cat-${category}`;
              return (
                <label
                  key={category}
                  htmlFor={id}
                  className="flex min-h-9 cursor-pointer items-center justify-between gap-2 text-caption text-text-secondary hover:text-text-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <Checkbox
                      id={id}
                      checked={checked}
                      onCheckedChange={() => toggleCategory(category)}
                    />
                    <span>{category}</span>
                  </span>
                  <span className="text-text-muted">({categoryCounts[category]})</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <Separator className="bg-border" />

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-text-primary">
            Brand
          </legend>
          <div className="space-y-2 pt-1">
            {availableBrands.map((brand) => {
              const checked = filters.brands.includes(brand);
              const id = `filter-brand-${brand}`;
              return (
                <label
                  key={brand}
                  htmlFor={id}
                  className="flex min-h-9 cursor-pointer items-center justify-between gap-2 text-caption text-text-secondary hover:text-text-primary"
                >
                  <span className="flex items-center gap-2.5">
                    <Checkbox
                      id={id}
                      checked={checked}
                      onCheckedChange={() => toggleBrand(brand)}
                    />
                    <span>{brand}</span>
                  </span>
                  <span className="text-text-muted">({brandCounts[brand] ?? 0})</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <Separator className="bg-border" />

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-text-primary">
            Price (INR)
          </legend>
          <RadioGroup
            value={filters.priceRange}
            onValueChange={(value) =>
              onChange({ ...filters, priceRange: value as PriceRangeKey })
            }
            className="space-y-2 pt-1"
          >
            {PRICE_RANGE_OPTIONS.map((option) => {
              const id = `filter-price-${option.key}`;
              return (
                <label
                  key={option.key}
                  htmlFor={id}
                  className="flex min-h-9 cursor-pointer items-center gap-2.5 text-caption text-text-secondary hover:text-text-primary"
                >
                  <RadioGroupItem id={id} value={option.key} />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </RadioGroup>
        </fieldset>

        <Separator className="bg-border" />

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-text-primary">
            Availability
          </legend>
          <div className="space-y-2 pt-1">
            {STOCK_STATUSES.map((status) => {
              const checked = filters.availability.includes(status);
              const id = `filter-stock-${status.replace(/\s+/g, '-')}`;
              return (
                <label
                  key={status}
                  htmlFor={id}
                  className="flex min-h-9 cursor-pointer items-center gap-2.5 text-caption text-text-secondary hover:text-text-primary"
                >
                  <Checkbox
                    id={id}
                    checked={checked}
                    onCheckedChange={() => toggleAvailability(status)}
                  />
                  <span>{status}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
    </aside>
  );
}

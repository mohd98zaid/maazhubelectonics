import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import type { ProductFilterState } from '@/lib/productFilters';
import type { ProductCategory } from '@/types/store';
import { FilterSidebar } from './FilterSidebar';

export interface MobileFilterSheetProps {
  filters: ProductFilterState;
  availableBrands: string[];
  categoryCounts: Record<'All' | ProductCategory, number>;
  brandCounts: Record<string, number>;
  activeFilterCount: number;
  onChange: (next: ProductFilterState) => void;
  onClearAll: () => void;
}

/**
 * Slide-over filter drawer for mobile and tablet viewports.
 */
export function MobileFilterSheet({
  filters,
  availableBrands,
  categoryCounts,
  brandCounts,
  activeFilterCount,
  onChange,
  onClearAll,
}: MobileFilterSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="min-h-11 gap-2 rounded-pill">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span>Filters</span>
          {activeFilterCount > 0 ? (
            <span className="inline-flex size-5 items-center justify-center rounded-pill bg-lime text-xs font-bold text-on-lime">
              {activeFilterCount}
            </span>
          ) : null}
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[88vw] max-w-sm overflow-y-auto border-border bg-bg p-4 text-text-primary"
      >
        <SheetHeader className="mb-3 px-1">
          <SheetTitle className="text-text-primary">Filter Catalog</SheetTitle>
          <SheetDescription className="text-text-secondary">
            Narrow down cameras, lenses, consoles, games, and accessories.
          </SheetDescription>
        </SheetHeader>
        <FilterSidebar
          filters={filters}
          availableBrands={availableBrands}
          categoryCounts={categoryCounts}
          brandCounts={brandCounts}
          onChange={onChange}
          onClearAll={onClearAll}
        />
      </SheetContent>
    </Sheet>
  );
}

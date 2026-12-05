import { useMemo, useState } from 'react';
import { ChevronRight, PackageSearch, Search, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CategoryChipBar,
  EmptyState,
  FilterSidebar,
  MobileFilterSheet,
  PageMeta,
  ProductCard,
  ProductGridSkeleton,
  QuickViewDialog,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  filterAndSortProducts,
  type PriceRangeKey,
  type ProductFilterState,
} from '@/lib/productFilters';
import { getCategoryCounts } from '@/lib/productService';
import { siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { useCartStore } from '@/store/cartStore';
import {
  PRODUCT_CATEGORIES,
  STOCK_STATUSES,
  type Product,
  type ProductCategory,
  type ProductSortOption,
  type StockStatus,
} from '@/types/store';

const ITEMS_PER_PAGE = 8;

function parseCsvList<T extends string>(
  raw: string | null,
  allowed?: readonly T[],
): T[] {
  if (!raw) return [];
  const items = raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  if (!allowed) return items as T[];
  return items.filter((item): item is T =>
    (allowed as readonly string[]).includes(item),
  );
}

/**
 * Product catalog listing with category chips, sidebar/sheet filters, sorting, search, pagination, and Quick View.
 */
export function ProductsPage() {
  const { products, isLoading } = useCatalog();
  const addItem = useCartStore((state) => state.addItem);
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  // Derive filter, search, sort, and page state directly from URL query parameters
  const filters: ProductFilterState = useMemo(() => {
    const categories = parseCsvList<ProductCategory>(
      searchParams.get('category'),
      PRODUCT_CATEGORIES,
    );
    const brands = parseCsvList<string>(searchParams.get('brand'));
    const rawPrice = searchParams.get('price');
    const priceRange: PriceRangeKey =
      rawPrice === 'under-500' ||
      rawPrice === '500-2000' ||
      rawPrice === '2000-5000' ||
      rawPrice === 'above-5000'
        ? rawPrice
        : 'all';
    const availability = parseCsvList<StockStatus>(
      searchParams.get('stock'),
      STOCK_STATUSES,
    );
    return { categories, brands, priceRange, availability };
  }, [searchParams]);

  const searchQuery = searchParams.get('q') ?? '';

  const sort: ProductSortOption = useMemo(() => {
    const param = searchParams.get('sort');
    if (
      param === 'newest' ||
      param === 'price-asc' ||
      param === 'price-desc' ||
      param === 'rating'
    ) {
      return param;
    }
    return 'newest';
  }, [searchParams]);

  const page = useMemo(() => {
    const raw = Number(searchParams.get('page'));
    return Number.isInteger(raw) && raw >= 1 ? raw : 1;
  }, [searchParams]);

  const categoryCounts = useMemo(
    () => getCategoryCounts(products),
    [products],
  );

  const { availableBrands, brandCounts } = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of products) {
      counts[item.brand] = (counts[item.brand] ?? 0) + 1;
    }
    return {
      availableBrands: Object.keys(counts).sort(),
      brandCounts: counts,
    };
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        filters,
        searchQuery,
        sort,
      }),
    [products, filters, searchQuery, sort],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const selectedChip: 'All' | ProductCategory =
    filters.categories.length === 1 ? filters.categories[0] : 'All';

  const activeFilterCount =
    filters.categories.length +
    filters.brands.length +
    filters.availability.length +
    (filters.priceRange === 'all' ? 0 : 1);

  const applyFilterState = (next: ProductFilterState) => {
    const params = new URLSearchParams(searchParams);
    if (next.categories.length > 0) {
      params.set('category', next.categories.join(','));
    } else {
      params.delete('category');
    }
    if (next.brands.length > 0) {
      params.set('brand', next.brands.join(','));
    } else {
      params.delete('brand');
    }
    if (next.priceRange !== 'all') {
      params.set('price', next.priceRange);
    } else {
      params.delete('price');
    }
    if (next.availability.length > 0) {
      params.set('stock', next.availability.join(','));
    } else {
      params.delete('stock');
    }
    params.delete('page');
    setSearchParams(params, { replace: true });
  };

  const handleChipSelect = (category: 'All' | ProductCategory) => {
    applyFilterState({
      ...filters,
      categories: category === 'All' ? [] : [category],
    });
  };

  const handleSearchChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value.trim().length > 0) {
      params.set('q', value);
    } else {
      params.delete('q');
    }
    params.delete('page');
    setSearchParams(params, { replace: true });
  };

  const handleSortChange = (nextSort: ProductSortOption) => {
    const params = new URLSearchParams(searchParams);
    if (nextSort === 'newest') {
      params.delete('sort');
    } else {
      params.set('sort', nextSort);
    }
    params.delete('page');
    setSearchParams(params, { replace: true });
  };

  const handlePageChange = (nextPage: number) => {
    const params = new URLSearchParams(searchParams);
    if (nextPage <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(nextPage));
    }
    setSearchParams(params, { replace: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const handleClearAll = () => {
    setSearchParams({}, { replace: true });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    addItem(product.id, quantity);
    showToast({
      title: 'Added to cart',
      description: `${product.name} (${quantity}) added to your cart.`,
    });
  };

  const startNum =
    filteredProducts.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endNum = Math.min(safePage * ITEMS_PER_PAGE, filteredProducts.length);

  return (
    <PageShell>
      <PageMeta
        title={`Products — ${siteConfig.name}`}
        description="Browse cameras, lenses, gaming consoles, games, and accessories on MaazHub."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 md:py-8">
        <div className="space-y-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-caption text-text-secondary"
          >
            <Link to="/" className="hover:text-lime">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-text-primary">
              {selectedChip === 'All' ? 'All Products' : selectedChip}
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary">
              Explore the collection
            </h1>
          </div>
          <p className="text-body text-text-secondary">
            Cameras, lenses, consoles, games, and gaming gear — buy, sell, or trade with {siteConfig.name}.
          </p>
        </div>

        <CategoryChipBar
          selectedCategory={selectedChip}
          counts={categoryCounts}
          onSelect={handleChipSelect}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by product name or brand..."
              aria-label="Search products by name"
              className="pr-10 pl-10"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-pill text-text-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <div className="lg:hidden">
              <MobileFilterSheet
                filters={filters}
                availableBrands={availableBrands}
                categoryCounts={categoryCounts}
                brandCounts={brandCounts}
                activeFilterCount={activeFilterCount}
                onChange={applyFilterState}
                onClearAll={handleClearAll}
              />
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="products-sort"
                className="text-caption text-text-secondary"
              >
                Sort by:
              </label>
              <Select
                value={sort}
                onValueChange={(value) =>
                  handleSortChange(value as ProductSortOption)
                }
              >
                <SelectTrigger
                  id="products-sort"
                  aria-label="Sort products"
                  className="min-h-11 w-44 rounded-pill border-border bg-surface text-text-primary sm:min-h-10"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border bg-surface-raised text-text-primary">
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-asc">Price Low to High</SelectItem>
                  <SelectItem value="price-desc">Price High to Low</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              availableBrands={availableBrands}
              categoryCounts={categoryCounts}
              brandCounts={brandCounts}
              onChange={applyFilterState}
              onClearAll={handleClearAll}
            />
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between text-caption text-text-secondary">
              <p>
                Showing{' '}
                <span className="font-semibold text-lime">
                  {startNum} – {endNum}
                </span>{' '}
                of {filteredProducts.length} products
              </p>
              {activeFilterCount > 0 || searchQuery ? (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="text-caption font-medium text-lime underline-offset-4 hover:underline"
                >
                  Reset filters
                </button>
              ) : null}
            </div>

            {isLoading ? (
              <ProductGridSkeleton count={8} />
            ) : paginatedProducts.length === 0 ? (
              <EmptyState
                icon={<PackageSearch className="size-7" aria-hidden="true" />}
                title="No matching gear found"
                description="Try clearing a filter or searching with a broader camera, lens, or console keyword."
                action={
                  <Button type="button" onClick={handleClearAll}>
                    Clear All Filters
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showQuickView
                    onQuickView={setQuickViewProduct}
                    onAddToCart={(item) => handleAddToCart(item, 1)}
                  />
                ))}
              </div>
            )}

            {totalPages > 1 ? (
              <Pagination className="pt-2">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(Math.max(1, safePage - 1));
                      }}
                      className={
                        safePage === 1 ? 'pointer-events-none opacity-40' : ''
                      }
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    const isCurrent = pageNum === safePage;
                    return (
                      <PaginationItem key={pageNum}>
                        <PaginationLink
                          href="#"
                          isActive={isCurrent}
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(pageNum);
                          }}
                          className={
                            isCurrent
                              ? 'rounded-pill bg-lime text-on-lime hover:bg-lime-hover hover:text-on-lime'
                              : 'rounded-pill text-text-secondary hover:bg-surface-raised hover:text-text-primary'
                          }
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(Math.min(totalPages, safePage + 1));
                      }}
                      className={
                        safePage === totalPages
                          ? 'pointer-events-none opacity-40'
                          : ''
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            ) : null}
          </div>
        </div>
      </div>

      <QuickViewDialog
        product={quickViewProduct}
        open={Boolean(quickViewProduct)}
        onOpenChange={(open) => {
          if (!open) setQuickViewProduct(null);
        }}
        onAddToCart={handleAddToCart}
      />
    </PageShell>
  );
}

import type {
  Product,
  ProductCategory,
  ProductSortOption,
  StockStatus,
} from '@/types/store';

export type PriceRangeKey =
  | 'all'
  | 'under-500'
  | '500-2000'
  | '2000-5000'
  | 'above-5000';

export interface ProductFilterState {
  categories: ProductCategory[];
  brands: string[];
  priceRange: PriceRangeKey;
  availability: StockStatus[];
}

export const PRICE_RANGE_OPTIONS: Array<{
  key: PriceRangeKey;
  label: string;
}> = [
  { key: 'all', label: 'All Prices' },
  { key: 'under-500', label: 'Under AED 500' },
  { key: '500-2000', label: 'AED 500 – AED 2,000' },
  { key: '2000-5000', label: 'AED 2,000 – AED 5,000' },
  { key: 'above-5000', label: 'Above AED 5,000' },
];

export function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  switch (range) {
    case 'under-500':
      return price < 500;
    case '500-2000':
      return price >= 500 && price <= 2000;
    case '2000-5000':
      return price > 2000 && price <= 5000;
    case 'above-5000':
      return price > 5000;
    default:
      return true;
  }
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    filters: ProductFilterState;
    searchQuery: string;
    sort: ProductSortOption;
  },
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (
      options.filters.categories.length > 0 &&
      !options.filters.categories.includes(product.category)
    ) {
      return false;
    }
    if (
      options.filters.brands.length > 0 &&
      !options.filters.brands.includes(product.brand)
    ) {
      return false;
    }
    if (!matchesPriceRange(product.price, options.filters.priceRange)) {
      return false;
    }
    if (
      options.filters.availability.length > 0 &&
      !options.filters.availability.includes(product.stockStatus)
    ) {
      return false;
    }
    if (query.length > 0) {
      const searchable =
        `${product.name} ${product.brand} ${product.category} ${product.shortSpecs}`.toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (options.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
    default:
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
  }
  return sorted;
}

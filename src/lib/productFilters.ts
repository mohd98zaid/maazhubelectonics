import type {
  Product,
  ProductCategory,
  ProductSortOption,
  StockStatus,
} from '@/types/store';

export type PriceRangeKey =
  | 'all'
  | 'under-10k'
  | '10k-50k'
  | '50k-100k'
  | 'above-100k';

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
  { key: 'under-10k', label: 'Under ₹10,000' },
  { key: '10k-50k', label: '₹10,000 – ₹50,000' },
  { key: '50k-100k', label: '₹50,000 – ₹1,00,000' },
  { key: 'above-100k', label: 'Above ₹1,00,000' },
];

export function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  switch (range) {
    case 'under-10k':
      return price < 10000;
    case '10k-50k':
      return price >= 10000 && price <= 50000;
    case '50k-100k':
      return price > 50000 && price <= 100000;
    case 'above-100k':
      return price > 100000;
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

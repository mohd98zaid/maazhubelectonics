import baseProductsData from '@/data/products.json';
import {
  PRODUCT_CATEGORIES,
  STOCK_STATUSES,
  type Product,
  type ProductCategory,
} from '@/types/store';

const SELLER_PRODUCTS_KEY = 'maazhub_seller_products_v1';
const DELETED_BASE_IDS_KEY = 'maazhub_deleted_base_ids_v1';
export const PRODUCTS_UPDATED_EVENT = 'maazhub:products-updated';

function emitProductsUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PRODUCTS_UPDATED_EVENT));
  }
}

function isValidProduct(candidate: unknown): candidate is Product {
  if (!candidate || typeof candidate !== 'object') return false;
  const item = candidate as Partial<Product>;
  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.brand === 'string' &&
    typeof item.category === 'string' &&
    (PRODUCT_CATEGORIES as readonly string[]).includes(item.category) &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    typeof item.rating === 'number' &&
    typeof item.shortSpecs === 'string' &&
    typeof item.description === 'string' &&
    Array.isArray(item.images) &&
    typeof item.stockStatus === 'string' &&
    (STOCK_STATUSES as readonly string[]).includes(item.stockStatus) &&
    Array.isArray(item.tags) &&
    typeof item.createdAt === 'string'
  );
}

function readSellerProductsFromStorage(): Product[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SELLER_PRODUCTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(isValidProduct)
      .map((item) => ({ ...item, source: 'seller' as const }));
  } catch {
    return [];
  }
}

function writeSellerProductsToStorage(products: Product[]): void {
  if (typeof window === 'undefined') return;
  const sanitized = products.map(({ source: _source, ...rest }) => rest);
  window.localStorage.setItem(SELLER_PRODUCTS_KEY, JSON.stringify(sanitized));
  emitProductsUpdated();
}

function readDeletedBaseIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DELETED_BASE_IDS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

function writeDeletedBaseIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(DELETED_BASE_IDS_KEY, JSON.stringify(ids));
  emitProductsUpdated();
}

export function getBaseProducts(): Product[] {
  return (baseProductsData as Product[]).map((item) => ({
    ...item,
    source: 'base' as const,
  }));
}

export function listSellerProducts(): Product[] {
  return readSellerProductsFromStorage().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/**
 * Loads base products from src/data/products.json and merges seller products
 * and overrides stored in localStorage. Designed to be swapped with an API repository later.
 */
export function listProducts(): Product[] {
  const base = getBaseProducts();
  const seller = readSellerProductsFromStorage();
  const deletedIds = new Set(readDeletedBaseIds());
  const byId = new Map<string, Product>();

  for (const item of base) {
    if (!deletedIds.has(item.id)) {
      byId.set(item.id, item);
    }
  }
  for (const item of seller) {
    if (!deletedIds.has(item.id)) {
      byId.set(item.id, item);
    }
  }

  return Array.from(byId.values());
}

export function getProductById(id: string): Product | undefined {
  return listProducts().find((item) => item.id === id);
}

export function saveSellerProduct(
  input: Omit<Product, 'id' | 'createdAt' | 'source'>,
): Product {
  const existing = readSellerProductsFromStorage();
  const slug = input.category.slice(0, 3).toLowerCase();
  const newProduct: Product = {
    ...input,
    id: `mh-sel-${slug}-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
    source: 'seller',
  };
  writeSellerProductsToStorage([newProduct, ...existing]);
  return newProduct;
}

/**
 * Updates an existing seller product, or stores an override for a base catalog product.
 */
export function updateSellerProduct(
  id: string,
  updates: Omit<Product, 'id' | 'createdAt' | 'source'>,
): Product | null {
  const existing = readSellerProductsFromStorage();
  const idx = existing.findIndex((item) => item.id === id);
  if (idx !== -1) {
    const updated: Product = {
      ...existing[idx],
      ...updates,
      id,
      source: 'seller',
    };
    const next = [...existing];
    next[idx] = updated;
    writeSellerProductsToStorage(next);
    return updated;
  }

  const baseMatch = getBaseProducts().find((item) => item.id === id);
  if (!baseMatch) return null;

  const overrideProduct: Product = {
    ...baseMatch,
    ...updates,
    id,
    source: 'seller',
  };
  writeSellerProductsToStorage([overrideProduct, ...existing]);
  return overrideProduct;
}

/**
 * Removes a seller-added product/override, or hides a base product from the active catalog.
 */
export function deleteSellerProduct(id: string): boolean {
  const existing = readSellerProductsFromStorage();
  const next = existing.filter((item) => item.id !== id);
  const removedSeller = next.length !== existing.length;
  if (removedSeller) {
    writeSellerProductsToStorage(next);
  }

  const isBase = getBaseProducts().some((item) => item.id === id);
  if (isBase) {
    const deletedIds = readDeletedBaseIds();
    if (!deletedIds.includes(id)) {
      writeDeletedBaseIds([...deletedIds, id]);
    }
    return true;
  }

  return removedSeller;
}

export function exportMergedCatalogJson(): string {
  const merged = listProducts().map(({ source: _source, ...rest }) => rest);
  return JSON.stringify(merged, null, 2);
}

export function importCatalogJson(rawJson: string): {
  importedCount: number;
  error?: string;
} {
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) {
      return {
        importedCount: 0,
        error: 'JSON must be an array of product objects.',
      };
    }

    const validItems = parsed.filter(isValidProduct);
    if (validItems.length === 0) {
      return {
        importedCount: 0,
        error: 'No valid products found in the imported JSON file.',
      };
    }

    const baseById = new Map(
      getBaseProducts().map((item) => [
        item.id,
        JSON.stringify({ ...item, source: undefined }),
      ]),
    );
    const existingSeller = readSellerProductsFromStorage();
    const sellerMap = new Map(existingSeller.map((item) => [item.id, item]));

    let importedCount = 0;
    for (const item of validItems) {
      const normalized = JSON.stringify({ ...item, source: undefined });
      const baseSerialized = baseById.get(item.id);
      if (baseSerialized === normalized) {
        continue;
      }
      sellerMap.set(item.id, { ...item, source: 'seller' });
      importedCount += 1;
    }

    if (importedCount === 0) {
      return {
        importedCount: 0,
        error: 'Catalog already matches all products in the uploaded file.',
      };
    }

    writeSellerProductsToStorage(Array.from(sellerMap.values()));
    return { importedCount };
  } catch {
    return { importedCount: 0, error: 'Invalid JSON file format.' };
  }
}

export function getDiscountPercent(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function getCategoryCounts(
  products: Product[],
): Record<'All' | ProductCategory, number> {
  const counts: Record<'All' | ProductCategory, number> = {
    All: products.length,
    Cameras: 0,
    Lenses: 0,
    Consoles: 0,
    Games: 0,
    Accessories: 0,
  };
  for (const product of products) {
    counts[product.category] += 1;
  }
  return counts;
}

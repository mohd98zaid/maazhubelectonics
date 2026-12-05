import { useEffect, useState } from 'react';
import {
  listProducts,
  listSellerProducts,
  PRODUCTS_UPDATED_EVENT,
} from '@/lib/productService';
import type { Product } from '@/types/store';

export function useCatalog() {
  const [products, setProducts] = useState<Product[]>(() => listProducts());
  const [sellerProducts, setSellerProducts] = useState<Product[]>(() =>
    listSellerProducts(),
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 60);

    const refresh = () => {
      setProducts(listProducts());
      setSellerProducts(listSellerProducts());
    };

    window.addEventListener(PRODUCTS_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(PRODUCTS_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return { products, sellerProducts, isLoading };
}

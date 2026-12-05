export const PRODUCT_CATEGORIES = [
  'Cameras',
  'Lenses',
  'Consoles',
  'Games',
  'Accessories',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const STOCK_STATUSES = [
  'In Stock',
  'Pre Order',
  'Out of Stock',
] as const;

export type StockStatus = (typeof STOCK_STATUSES)[number];

export type ProductSortOption =
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  rating: number;
  shortSpecs: string;
  description: string;
  images: string[];
  stockStatus: StockStatus;
  tags: string[];
  createdAt: string;
  source?: 'base' | 'seller';
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export const ORDER_STATUSES = ['New', 'Contacted', 'Completed'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderLineItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  orderId: string;
  customerName: string;
  phone: string;
  city: string;
  fullAddress: string;
  note?: string;
  items: OrderLineItem[];
  total: number;
  createdAt: string;
  status: OrderStatus;
}

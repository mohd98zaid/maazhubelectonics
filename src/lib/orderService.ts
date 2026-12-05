import type { Order, OrderLineItem, OrderStatus } from '@/types/store';

const ORDERS_STORAGE_KEY = 'maazhub_orders_v1';
export const ORDERS_UPDATED_EVENT = 'maazhub:orders-updated';

function emitOrdersUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ORDERS_UPDATED_EVENT));
  }
}

export function generateOrderId(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const randomDigits = String(Math.floor(1000 + Math.random() * 9000));
  return `MH${year}${month}${day}${randomDigits}`;
}

export function listOrders(): Order[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as Order[]).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  } catch {
    return [];
  }
}

export function getOrderById(orderId: string): Order | undefined {
  return listOrders().find((order) => order.orderId === orderId);
}

export interface CreateOrderInput {
  customerName: string;
  phone: string;
  city: string;
  fullAddress: string;
  note?: string;
  items: OrderLineItem[];
  total: number;
}

export function createAndSaveOrder(input: CreateOrderInput): Order {
  const order: Order = {
    orderId: generateOrderId(),
    customerName: input.customerName.trim(),
    phone: input.phone.trim(),
    city: input.city.trim(),
    fullAddress: input.fullAddress.trim(),
    note: input.note?.trim() || undefined,
    items: input.items,
    total: input.total,
    createdAt: new Date().toISOString(),
    status: 'New',
  };

  const existing = listOrders();
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(
      ORDERS_STORAGE_KEY,
      JSON.stringify([order, ...existing]),
    );
    emitOrdersUpdated();
  }
  return order;
}

export function updateOrderStatus(orderId: string, status: OrderStatus): Order | null {
  const existing = listOrders();
  const idx = existing.findIndex((order) => order.orderId === orderId);
  if (idx === -1) return null;

  const updated: Order = { ...existing[idx], status };
  const next = [...existing];
  next[idx] = updated;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
    emitOrdersUpdated();
  }
  return updated;
}

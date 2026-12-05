import { useEffect, useState } from 'react';
import { listOrders, ORDERS_UPDATED_EVENT } from '@/lib/orderService';
import type { Order } from '@/types/store';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>(() => listOrders());

  useEffect(() => {
    const refresh = () => {
      setOrders(listOrders());
    };

    window.addEventListener(ORDERS_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);

    return () => {
      window.removeEventListener(ORDERS_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return { orders };
}

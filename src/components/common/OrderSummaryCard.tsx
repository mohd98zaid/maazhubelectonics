import type { ReactNode } from 'react';
import { Separator } from '@/components/ui/separator';
import { formatINR } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface SummaryLineItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderSummaryCardProps {
  title?: string;
  items?: SummaryLineItem[];
  subtotal: number;
  total: number;
  note?: string;
  footerAction?: ReactNode;
  className?: string;
}

/**
 * Reusable summary panel showing line items, INR subtotal/total, and primary action slot.
 */
export function OrderSummaryCard({
  title = 'Order Summary',
  items,
  subtotal,
  total,
  note,
  footerAction,
  className,
}: OrderSummaryCardProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        'rounded-card-lg border border-border bg-surface p-6',
        className,
      )}
    >
      <h2 className="text-h3 font-semibold text-text-primary">{title}</h2>

      {items && items.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 text-sm"
            >
              <span className="text-text-secondary">
                {item.name}{' '}
                <span className="text-text-muted">× {item.quantity}</span>
              </span>
              <span className="shrink-0 font-medium text-text-primary">
                {formatINR(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      <Separator className="my-4 bg-border" />

      <div className="space-y-2.5 text-sm">
        <div className="flex items-center justify-between text-text-secondary">
          <span>Subtotal</span>
          <span className="font-medium text-text-primary">
            {formatINR(subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between text-text-secondary">
          <span>Delivery &amp; Payment</span>
          <span className="text-caption text-lime">Confirmed on WhatsApp</span>
        </div>
      </div>

      <Separator className="my-4 bg-border" />

      <div className="flex items-center justify-between">
        <span className="text-base font-semibold text-text-primary">Total</span>
        <span className="text-h2 font-bold text-lime">{formatINR(total)}</span>
      </div>

      {note ? (
        <p className="mt-3 text-caption text-text-secondary">{note}</p>
      ) : null}

      {footerAction ? <div className="mt-5 space-y-2.5">{footerAction}</div> : null}
    </section>
  );
}

import type { ReactNode } from 'react';
import { Separator } from '@/components/ui/separator';
import { formatAED } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface SummaryLineItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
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
 * Reusable summary panel showing line items with optional thumbnails, AED subtotal/total, and primary action slot.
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
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-h3 font-semibold text-text-primary">{title}</h2>
        {items && items.length > 0 ? (
          <span className="text-caption text-text-secondary">
            {(() => {
              const count = items.reduce((sum, item) => sum + item.quantity, 0);
              return `${count} ${count === 1 ? 'item' : 'items'}`;
            })()}
          </span>
        ) : null}
      </div>

      {items && items.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-11 shrink-0 rounded-input border border-border bg-surface-raised object-cover"
                  />
                ) : null}
                <div className="min-w-0">
                  <p className="truncate font-medium text-text-primary">
                    {item.name}
                  </p>
                  <p className="text-caption text-text-muted">
                    Qty {item.quantity} &times; {formatAED(item.price)}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-semibold text-text-primary">
                {formatAED(item.price * item.quantity)}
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
            {formatAED(subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between text-text-secondary">
          <span>Delivery &amp; Payment</span>
          <span className="text-caption font-medium text-lime">
            Confirmed on WhatsApp
          </span>
        </div>
      </div>

      <Separator className="my-4 bg-border" />

      <div className="flex items-center justify-between">
        <span className="text-base font-semibold text-text-primary">Total</span>
        <span className="text-h2 font-bold text-lime">{formatAED(total)}</span>
      </div>

      {note ? (
        <p className="mt-3 text-caption leading-relaxed text-text-secondary">
          {note}
        </p>
      ) : null}

      {footerAction ? <div className="mt-5 space-y-2.5">{footerAction}</div> : null}
    </section>
  );
}

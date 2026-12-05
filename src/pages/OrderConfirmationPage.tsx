import { CheckCircle2, Info, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  EmptyState,
  OrderProgressSteps,
  OrderSummaryCard,
  PageMeta,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getOrderById } from '@/lib/orderService';
import { isDemoMode, siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { buildOrderWhatsAppMessage, openOrderWhatsApp } from '@/lib/whatsapp';

interface ConfirmationLocationState {
  popupBlocked?: boolean;
  demoMode?: boolean;
}

/**
 * Post-order confirmation screen displaying Order ID, summary, WhatsApp retry button,
 * and next-step guidance.
 */
export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const location = useLocation();
  const state = (location.state as ConfirmationLocationState | null) ?? null;
  const { showToast } = useToast();
  const { products } = useCatalog();

  const order = orderId ? getOrderById(orderId) : undefined;

  if (!order) {
    return (
      <PageShell>
        <PageMeta title={`Order Not Found — ${siteConfig.name}`} />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon={<ShoppingBag className="size-7" aria-hidden="true" />}
            title="Order not found"
            description="We could not locate this order on this browser. Browse our catalog to place a new WhatsApp order."
            action={
              <Button asChild>
                <Link to="/products">Continue Shopping</Link>
              </Button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const previewMessage = buildOrderWhatsAppMessage(order);
  const demoActive = state?.demoMode ?? isDemoMode;
  const productImageMap = new Map(
    products.map((product) => [product.id, product.images[0]]),
  );

  const handleOpenWhatsApp = () => {
    const result = openOrderWhatsApp(order);
    if (result.demoMode) {
      showToast({
        title: 'Demo Mode Active',
        description:
          'Real WhatsApp orders are disabled on this non-commercial demo.',
        variant: 'info',
      });
    }
  };

  return (
    <PageShell>
      <PageMeta
        title={`Order ${order.orderId} Confirmed — ${siteConfig.name}`}
        description={`WhatsApp order ${order.orderId} confirmation on MaazHub.`}
      />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <OrderProgressSteps currentStep={3} />

        <section className="rounded-card-lg border border-border bg-surface p-6 text-center sm:p-8">
          <div className="mb-4 flex justify-center">
            <div className="inline-flex size-16 items-center justify-center rounded-pill bg-lime text-on-lime">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </div>
          </div>
          <Badge variant="secondary" className="mb-3">
            Order ID: {order.orderId}
          </Badge>
          <h1 className="text-h1 font-bold text-text-primary">
            {demoActive
              ? 'Demo Order Saved Locally'
              : 'Order Saved! Send on WhatsApp'}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-body text-text-secondary">
            {demoActive ? (
              <>
                Thank you,{' '}
                <span className="font-semibold text-text-primary">
                  {order.customerName}
                </span>
                . This public demo stores orders only in your browser and does
                not transmit real orders or accept payments.
              </>
            ) : (
              <>
                Thank you,{' '}
                <span className="font-semibold text-text-primary">
                  {order.customerName}
                </span>
                . Our seller will contact you on WhatsApp to confirm final
                pricing, payment method, and delivery timing.
              </>
            )}
          </p>

          {demoActive ? (
            <div className="mx-auto mt-4 flex max-w-lg items-start gap-2.5 rounded-input border border-border bg-surface-raised px-4 py-3 text-left text-caption text-text-secondary">
              <Info
                className="mt-0.5 size-4 shrink-0 text-lime"
                aria-hidden="true"
              />
              <span>
                Demo mode is active because{' '}
                <code className="text-text-primary">VITE_SELLER_WHATSAPP</code>{' '}
                is set to a placeholder. Generated message preview is shown
                below.
              </span>
            </div>
          ) : state?.popupBlocked ? (
            <p className="mx-auto mt-4 max-w-lg rounded-input border border-lime/50 bg-surface-raised px-4 py-3 text-sm text-lime">
              Your browser blocked the WhatsApp popup window. Tap &ldquo;Open
              WhatsApp Again&rdquo; below to send your order message.
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {!demoActive ? (
              <Button type="button" size="lg" onClick={handleOpenWhatsApp}>
                <MessageCircle aria-hidden="true" />
                Open WhatsApp Again
              </Button>
            ) : null}
            <Button asChild variant={demoActive ? 'default' : 'outline'} size="lg">
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-3 rounded-card-lg border border-border bg-surface p-6">
            <h2 className="text-h3 font-semibold text-text-primary">
              Customer Details
            </h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-text-secondary">Name</dt>
                <dd className="font-medium text-text-primary">
                  {order.customerName}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-text-secondary">Phone</dt>
                <dd className="font-medium text-text-primary">{order.phone}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-text-secondary">City</dt>
                <dd className="font-medium text-text-primary">{order.city}</dd>
              </div>
              <div>
                <dt className="text-text-secondary">Address</dt>
                <dd className="mt-0.5 font-medium text-text-primary">
                  {order.fullAddress}
                </dd>
              </div>
              {order.note ? (
                <div>
                  <dt className="text-text-secondary">Note</dt>
                  <dd className="mt-0.5 text-text-primary">{order.note}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <OrderSummaryCard
            items={order.items.map((item) => ({
              id: item.productId,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              image: productImageMap.get(item.productId),
            }))}
            subtotal={order.total}
            total={order.total}
          />
        </div>

        <section className="space-y-2 rounded-card-lg border border-border bg-surface p-6">
          <h2 className="text-h3 font-semibold text-text-primary">
            WhatsApp Message Preview
          </h2>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-input border border-border bg-bg p-4 text-caption text-text-secondary">
            {previewMessage}
          </pre>
        </section>
      </div>
    </PageShell>
  );
}

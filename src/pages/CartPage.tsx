import { useMemo } from 'react';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  EmptyState,
  OrderProgressSteps,
  OrderSummaryCard,
  PageMeta,
  QuantityStepper,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { formatAED, siteConfig } from '@/lib/site';
import { useCatalog } from '@/lib/useCatalog';
import { useCartStore } from '@/store/cartStore';

/**
 * Shopping cart page displaying persisted cart line items, quantity controls,
 * remove actions, and AED order summary.
 */
export function CartPage() {
  const { products } = useCatalog();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const enrichedItems = useMemo(() => {
    const productMap = new Map(products.map((product) => [product.id, product]));
    return items
      .map((cartItem) => {
        const product = productMap.get(cartItem.productId);
        if (!product) return null;
        return {
          cartItem,
          product,
          lineTotal: product.price * cartItem.quantity,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [items, products]);

  const subtotal = enrichedItems.reduce(
    (sum, entry) => sum + entry.lineTotal,
    0,
  );
  const totalCount = enrichedItems.reduce(
    (sum, entry) => sum + entry.cartItem.quantity,
    0,
  );

  return (
    <PageShell>
      <PageMeta
        title={`Cart (${totalCount}) — ${siteConfig.name}`}
        description="Review your selected cameras, lenses, consoles, and accessories before placing your WhatsApp order."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 md:py-8">
        <OrderProgressSteps currentStep={1} />

        <div className="flex items-center gap-3">
          <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
          <h1 className="text-h1 font-bold text-text-primary">
            My Cart{' '}
            {totalCount > 0 ? (
              <span className="text-h3 font-medium text-text-secondary">
                ({totalCount} {totalCount === 1 ? 'item' : 'items'})
              </span>
            ) : null}
          </h1>
        </div>

        {enrichedItems.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="size-7" aria-hidden="true" />}
            title="Your cart is empty"
            description="Browse our cameras, lenses, gaming consoles, games, and accessories to build your WhatsApp order."
            action={
              <Button asChild>
                <Link to="/products">
                  Browse Products
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            }
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {enrichedItems.map(({ cartItem, product, lineTotal }) => {
                const imageSrc =
                  product.images[0] ?? './images/products/angle-detail.svg';
                return (
                  <article
                    key={product.id}
                    className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <Link
                        to={`/products/${product.id}`}
                        className="size-20 shrink-0 overflow-hidden rounded-input border border-border bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <img
                          src={imageSrc}
                          alt={`${product.brand} ${product.name}`}
                          className="size-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0 space-y-1">
                        <p className="text-caption font-medium text-text-secondary">
                          {product.brand}
                        </p>
                        <Link
                          to={`/products/${product.id}`}
                          className="block font-semibold text-text-primary hover:text-lime"
                        >
                          {product.name}
                        </Link>
                        <p className="text-sm font-medium text-lime">
                          {formatAED(product.price)} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <QuantityStepper
                        value={cartItem.quantity}
                        onChange={(qty) => updateQuantity(product.id, qty)}
                        label={`Quantity for ${product.name}`}
                      />
                      <p className="min-w-24 text-right text-base font-bold text-text-primary">
                        {formatAED(lineTotal)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="inline-flex size-11 items-center justify-center rounded-pill border border-border text-text-secondary transition-colors hover:border-danger hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-10"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="lg:col-span-4">
              <OrderSummaryCard
                subtotal={subtotal}
                total={subtotal}
                note="No online payment required now. You will confirm payment & delivery with the seller on WhatsApp."
                footerAction={
                  <>
                    <Button asChild size="lg" className="w-full">
                      <Link to="/checkout">
                        Proceed to Order
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/products">Continue Shopping</Link>
                    </Button>
                  </>
                }
              />
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}

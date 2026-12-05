import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  EmptyState,
  OrderProgressSteps,
  OrderSummaryCard,
  PageMeta,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createAndSaveOrder } from '@/lib/orderService';
import { isDemoMode, siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { cn } from '@/lib/utils';
import { openOrderWhatsApp } from '@/lib/whatsapp';
import { useCartStore } from '@/store/cartStore';

const UAE_EMIRATE_CHIPS = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Al Ain',
] as const;

interface CheckoutFormErrors {
  customerName?: string;
  phone?: string;
  city?: string;
  fullAddress?: string;
}

/**
 * Short checkout order form that validates customer details, persists the order
 * in localStorage, clears the cart, and opens WhatsApp with the full order summary.
 */
export function CheckoutPage() {
  const { products } = useCatalog();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<CheckoutFormErrors>({});

  const summaryItems = useMemo(() => {
    const productMap = new Map(products.map((product) => [product.id, product]));
    return items
      .map((cartItem) => {
        const product = productMap.get(cartItem.productId);
        if (!product) return null;
        return {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: cartItem.quantity,
          image: product.images[0],
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [items, products]);

  const total = summaryItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const validate = (): boolean => {
    const nextErrors: CheckoutFormErrors = {};
    const cleanedPhone = phone.replace(/[\s-]/g, '');

    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!/^\d{9,10}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Enter a valid 9 to 10-digit UAE mobile number.';
    }
    if (city.trim().length < 2) {
      nextErrors.city = 'Please enter or select your Emirate / city.';
    }
    if (fullAddress.trim().length < 8) {
      nextErrors.fullAddress = 'Please enter your complete delivery address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const cleanedPhone = phone.replace(/[\s-]/g, '');
    const order = createAndSaveOrder({
      customerName,
      phone: cleanedPhone,
      city,
      fullAddress,
      note,
      items: summaryItems.map((item) => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total,
    });

    clearCart();
    const { opened, demoMode } = openOrderWhatsApp(order);

    showToast({
      title: demoMode ? 'Demo order recorded' : 'Order placed',
      description: demoMode
        ? `Demo order ${order.orderId} saved locally. Real WhatsApp orders are disabled in demo mode.`
        : `Order ${order.orderId} saved. Opening WhatsApp...`,
      variant: demoMode ? 'info' : 'success',
    });

    navigate(`/order-confirmation/${order.orderId}`, {
      state: { popupBlocked: !opened && !demoMode, demoMode },
    });
  };

  return (
    <PageShell>
      <PageMeta
        title={`Order Form — ${siteConfig.name}`}
        description="Enter your delivery details and place your MaazHub order directly on WhatsApp."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 md:py-8">
        <OrderProgressSteps currentStep={2} />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary">
              Complete Your Order
            </h1>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/cart">
              <ArrowLeft aria-hidden="true" />
              Back to Cart
            </Link>
          </Button>
        </div>

        {summaryItems.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="size-7" aria-hidden="true" />}
            title="No items to order"
            description="Add at least one item to your cart before completing the WhatsApp order form."
            action={
              <Button asChild>
                <Link to="/products">Explore Products</Link>
              </Button>
            }
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-card-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-7"
            >
              <div className="space-y-1">
                <h2 className="text-h3 font-semibold text-text-primary">
                  Contact &amp; Delivery Details
                </h2>
                <p className="text-caption text-text-secondary">
                  {isDemoMode
                    ? 'Non-commercial demo mode: orders are saved only in your browser and are not transmitted to a live seller.'
                    : 'No account or online payment needed. We will message you on WhatsApp to confirm price, payment, and dispatch.'}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-name"
                    className="block text-sm font-medium text-text-primary"
                  >
                    Full Name <span className="text-lime">*</span>
                  </label>
                  <Input
                    id="checkout-name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tariq Al Mansoor"
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={
                      errors.customerName ? 'checkout-name-err' : undefined
                    }
                  />
                  {errors.customerName ? (
                    <p id="checkout-name-err" className="text-caption text-danger">
                      {errors.customerName}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-phone"
                    className="block text-sm font-medium text-text-primary"
                  >
                    Phone Number (UAE 9–10 digits) <span className="text-lime">*</span>
                  </label>
                  <Input
                    id="checkout-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0501234567"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? 'checkout-phone-err' : undefined
                    }
                  />
                  {errors.phone ? (
                    <p id="checkout-phone-err" className="text-caption text-danger">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="checkout-city"
                  className="block text-sm font-medium text-text-primary"
                >
                  Emirate / City <span className="text-lime">*</span>
                </label>
                <Input
                  id="checkout-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Dubai"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'checkout-city-err' : undefined}
                />
                <div
                  className="flex flex-wrap items-center gap-2 pt-0.5"
                  role="group"
                  aria-label="Quick select UAE Emirate"
                >
                  {UAE_EMIRATE_CHIPS.map((emirate) => {
                    const active = city.trim().toLowerCase() === emirate.toLowerCase();
                    return (
                      <button
                        key={emirate}
                        type="button"
                        onClick={() => setCity(emirate)}
                        aria-pressed={active}
                        className={cn(
                          'inline-flex min-h-9 items-center gap-1 rounded-pill border px-3 text-caption font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          active
                            ? 'border-lime bg-lime text-on-lime font-semibold'
                            : 'border-border bg-surface-raised text-text-secondary hover:border-text-muted hover:text-text-primary',
                        )}
                      >
                        <MapPin className="size-3" aria-hidden="true" />
                        {emirate}
                      </button>
                    );
                  })}
                </div>
                {errors.city ? (
                  <p id="checkout-city-err" className="text-caption text-danger">
                    {errors.city}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-address"
                  className="block text-sm font-medium text-text-primary"
                >
                  Full Address <span className="text-lime">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  placeholder="Villa / flat no., building, street, area, Emirate"
                  aria-invalid={Boolean(errors.fullAddress)}
                  aria-describedby={
                    errors.fullAddress ? 'checkout-address-err' : undefined
                  }
                  className="w-full rounded-input border border-border bg-surface-raised px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-danger"
                />
                {errors.fullAddress ? (
                  <p id="checkout-address-err" className="text-caption text-danger">
                    {errors.fullAddress}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-note"
                  className="block text-sm font-medium text-text-primary"
                >
                  Note (Optional)
                </label>
                <Input
                  id="checkout-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Trade-in details, preferred delivery window, etc."
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                <MessageCircle aria-hidden="true" />
                Place Order on WhatsApp
              </Button>
            </form>

            <div className="space-y-4 lg:col-span-5">
              <OrderSummaryCard
                items={summaryItems}
                subtotal={total}
                total={total}
                note="Clicking Place Order on WhatsApp saves your order ID and prepares your prefilled item list."
              />

              <aside
                aria-label="What happens next"
                className="space-y-2.5 rounded-card border border-border bg-surface p-5"
              >
                <h3 className="text-sm font-semibold text-text-primary">
                  What happens next?
                </h3>
                <ul className="space-y-2 text-caption text-text-secondary">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                    <span>
                      Your order receives an instant reference ID (
                      <code className="text-text-primary">MH...</code>).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                    <span>No card payment is charged online on this website.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                    <span>Delivery across Dubai &amp; UAE or pickup is arranged on WhatsApp.</span>
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}

import { useMemo, useState, type FormEvent } from 'react';
import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Disc3,
  Gamepad2,
  Headphones,
  MessageCircle,
  Repeat,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PageMeta,
  ProductCard,
  ProductGridSkeleton,
  QuickViewDialog,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getCategoryCounts } from '@/lib/productService';
import { formatAED, siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { useCartStore } from '@/store/cartStore';
import type { Product, ProductCategory } from '@/types/store';

const CATEGORY_CARDS: Array<{
  category: ProductCategory;
  subtitle: string;
  icon: typeof Camera;
}> = [
  { category: 'Cameras', subtitle: 'Mirrorless & Cinema', icon: Camera },
  { category: 'Lenses', subtitle: 'Primes & Telephoto', icon: Aperture },
  { category: 'Consoles', subtitle: 'PS5, Xbox & Handhelds', icon: Gamepad2 },
  { category: 'Games', subtitle: 'Physical Editions', icon: Disc3 },
  { category: 'Accessories', subtitle: 'Audio, Rigs & Controllers', icon: Headphones },
];

/**
 * Storefront landing page featuring desktop split hero + promo cards, category tiles,
 * trust highlights, Today's Special & Popular rows, and mobile app-style layout.
 */
export function HomePage() {
  const { products, isLoading } = useCatalog();
  const addItem = useCartStore((state) => state.addItem);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileSearch, setMobileSearch] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const categoryCounts = useMemo(
    () => getCategoryCounts(products),
    [products],
  );

  const heroProduct = products[0];
  const promoLens = products.find((item) => item.id === 'mh-lns-001') ?? products[1];
  const promoConsole =
    products.find((item) => item.id === 'mh-con-001') ?? products[2];

  const todaysSpecial = products
    .filter((item) => item.tags.includes("Today's Special"))
    .slice(0, 4);
  const specialList =
    todaysSpecial.length >= 4 ? todaysSpecial : products.slice(0, 4);

  const popularProducts = products
    .filter(
      (item) =>
        item.tags.includes('Popular') || item.tags.includes('Bestseller'),
    )
    .slice(0, 4);
  const popularList =
    popularProducts.length >= 4 ? popularProducts : products.slice(4, 8);

  const handleAddToCart = (product: Product, quantity = 1) => {
    addItem(product.id, quantity);
    showToast({
      title: 'Added to cart',
      description: `${product.name} (${quantity}) added to your cart.`,
    });
  };

  const handleMobileSearch = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = mobileSearch.trim();
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

  return (
    <PageShell>
      <PageMeta
        title={`${siteConfig.name} — ${siteConfig.tagline}`}
        description={siteConfig.description}
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6 md:py-8">
        {/* Mobile App-Style Hero & Search (< md) */}
        <section className="space-y-4 md:hidden" aria-label="Featured storefront">
          <form onSubmit={handleMobileSearch} role="search" className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Search cameras, lenses, consoles..."
              aria-label="Search products"
              className="pl-10"
            />
          </form>

          <div className="relative overflow-hidden rounded-card-lg border border-border bg-surface p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-2.5">
                <Badge>
                  <Sparkles aria-hidden="true" />
                  UAE Gear Exchange
                </Badge>
                <h1 className="text-h2 font-bold leading-tight uppercase text-text-primary">
                  {siteConfig.tagline}
                </h1>
                <p className="text-caption text-text-secondary">
                  Cameras, lenses &amp; consoles — order via WhatsApp.
                </p>
                <Button asChild size="sm" className="min-h-11 px-5">
                  <Link to="/products">
                    Shop Now
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              {heroProduct ? (
                <img
                  src={heroProduct.images[0]}
                  alt={heroProduct.name}
                  className="size-28 shrink-0 rounded-card border border-border object-cover"
                />
              ) : null}
            </div>
          </div>

          {promoLens ? (
            <Link
              to={`/products/${promoLens.id}`}
              className="flex items-center justify-between gap-3 rounded-card bg-lime px-4 py-3.5 text-on-lime transition-colors hover:bg-lime-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold">{promoLens.name}</p>
                <p className="text-caption opacity-85">
                  Starting at {formatAED(promoLens.price)} — Tap to inspect
                </p>
              </div>
              <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
            </Link>
          ) : null}
        </section>

        {/* Desktop Split Hero + Two Promo Cards (>= md) */}
        <section
          className="hidden gap-5 md:grid md:grid-cols-12"
          aria-label="Hero showcase"
        >
          <div className="relative flex flex-col justify-between overflow-hidden rounded-card-lg border border-border bg-surface p-8 md:col-span-8 lg:flex-row lg:items-center lg:gap-8">
            <div className="z-10 max-w-md space-y-4">
              {heroProduct ? (
                <div className="space-y-0.5">
                  <p className="text-caption font-medium text-text-secondary">
                    {heroProduct.name}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-caption text-text-muted">Starting at</span>
                    <span className="text-h2 font-bold text-text-primary">
                      {formatAED(heroProduct.price)}
                    </span>
                  </div>
                </div>
              ) : null}

              <div className="space-y-2.5 pt-1">
                <p className="text-sm font-semibold text-lime">
                  Media &amp; Gaming Exchange · UAE
                </p>
                <h1 className="text-display font-bold uppercase tracking-tight text-text-primary">
                  {siteConfig.tagline}
                </h1>
                <p className="text-body leading-relaxed text-text-secondary">
                  Trade, buy, and upgrade inspected cameras, lenses, and gaming gear across the UAE with direct WhatsApp confirmation.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg">
                  <Link to="/products">
                    Shop Now
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact?topic=trade-in">Trade Your Gear</Link>
                </Button>
              </div>
            </div>

            {heroProduct ? (
              <div className="mt-6 shrink-0 lg:mt-0">
                <Link
                  to={`/products/${heroProduct.id}`}
                  className="group block overflow-hidden rounded-card border border-border bg-bg transition-colors hover:border-lime/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src="./images/products/hero-gear.jpg"
                    alt={`${heroProduct.brand} ${heroProduct.name} and gaming controller`}
                    className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] lg:w-88"
                  />
                </Link>
              </div>
            ) : null}
          </div>

          <div className="grid gap-5 md:col-span-4">
            {promoLens ? (
              <Link
                to={`/products/${promoLens.id}`}
                className="group flex items-center justify-between gap-4 rounded-card-lg border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-2">
                  <p className="text-h3 font-semibold text-text-primary transition-colors group-hover:text-lime">
                    {promoLens.name}
                  </p>
                  <p className="text-caption text-text-secondary">
                    {promoLens.shortSpecs}
                  </p>
                  <p className="text-base font-bold text-lime">
                    {formatAED(promoLens.price)}
                  </p>
                </div>
                <div className="relative shrink-0">
                  <img
                    src={promoLens.images[0]}
                    alt={promoLens.name}
                    className="size-24 rounded-input border border-border object-cover"
                  />
                  <span className="mt-2 flex justify-end text-text-secondary transition-colors group-hover:text-lime">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ) : null}

            {promoConsole ? (
              <Link
                to={`/products/${promoConsole.id}`}
                className="group flex items-center justify-between gap-4 rounded-card-lg border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-2">
                  <p className="text-h3 font-semibold text-text-primary transition-colors group-hover:text-lime">
                    Next-Gen Console
                  </p>
                  <p className="text-caption text-text-secondary">
                    {promoConsole.name}
                  </p>
                  <p className="text-base font-bold text-lime">
                    {formatAED(promoConsole.price)}
                  </p>
                </div>
                <div className="relative shrink-0">
                  <img
                    src={promoConsole.images[0]}
                    alt={promoConsole.name}
                    className="size-24 rounded-input border border-border object-cover"
                  />
                  <span className="mt-2 flex justify-end text-text-secondary transition-colors group-hover:text-lime">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ) : null}
          </div>
        </section>

        {/* Browse by Category Strip */}
        <section className="space-y-4" aria-labelledby="categories-heading">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2
                id="categories-heading"
                className="text-h3 font-bold uppercase tracking-wide text-text-primary"
              >
                Shop by Category
              </h2>
            </div>
            <Link
              to="/products"
              className="text-caption font-medium text-text-secondary hover:text-lime"
            >
              All ({categoryCounts.All})
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORY_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.category}
                  to={`/products?category=${encodeURIComponent(item.category)}`}
                  className="group flex items-center gap-2.5 rounded-card border border-border bg-surface p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-3 sm:p-3.5"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-input bg-surface-raised text-lime transition-colors group-hover:bg-lime group-hover:text-on-lime sm:size-10">
                    <Icon className="size-4 sm:size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-text-primary group-hover:text-lime sm:text-sm">
                      {item.category}
                    </p>
                    <p className="truncate text-caption text-text-muted">
                      {categoryCounts[item.category]} items
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Today's Special Row */}
        <section className="space-y-5" aria-labelledby="todays-special-heading">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2
                id="todays-special-heading"
                className="text-h2 font-bold uppercase tracking-wide text-text-primary"
              >
                Today&apos;s Special
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-text-secondary transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9"
            >
              See More
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {isLoading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {specialList.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                  onAddToCart={(item) => handleAddToCart(item, 1)}
                />
              ))}
            </div>
          )}
        </section>

        {/* MaazHub Storefront Guarantees */}
        <section
          aria-label="Storefront highlights"
          className="grid gap-4 md:grid-cols-3"
        >
          <div className="flex items-start gap-3.5 rounded-card border border-border bg-surface p-5">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill bg-surface-raised text-lime">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Bench-Tested Hardware
              </h3>
              <p className="mt-1 text-caption text-text-secondary">
                Every camera sensor, lens element, and console port is verified prior to dispatch.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-card border border-border bg-surface p-5">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill bg-surface-raised text-lime">
              <MessageCircle className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Direct WhatsApp Confirmation
              </h3>
              <p className="mt-1 text-caption text-text-secondary">
                No checkout friction — confirm stock photos, Emirates delivery, and payment directly.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-card border border-border bg-surface p-5">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill bg-surface-raised text-lime">
              <Repeat className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Buy, Sell &amp; Trade-In
              </h3>
              <p className="mt-1 text-caption text-text-secondary">
                Upgrade your body, glass, or console by trading in existing gear for instant credit.
              </p>
            </div>
          </div>
        </section>

        {/* Popular Row */}
        <section className="space-y-5" aria-labelledby="popular-heading">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2
                id="popular-heading"
                className="text-h2 font-bold uppercase tracking-wide text-text-primary"
              >
                Popular Products
              </h2>
            </div>
            <Link
              to="/products?sort=rating"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-text-secondary transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9"
            >
              See More
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {isLoading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {popularList.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                  onAddToCart={(item) => handleAddToCart(item, 1)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <QuickViewDialog
        product={quickViewProduct}
        open={Boolean(quickViewProduct)}
        onOpenChange={(open) => {
          if (!open) setQuickViewProduct(null);
        }}
        onAddToCart={handleAddToCart}
      />
    </PageShell>
  );
}

import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Search, Sparkles } from 'lucide-react';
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
import { formatINR, siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { useCartStore } from '@/store/cartStore';
import type { Product } from '@/types/store';

/**
 * Storefront landing page matching the desktop hero + promo cards + grids
 * and mobile app-style hero + promo banner + 2-column popular grid.
 */
export function HomePage() {
  const { products, isLoading } = useCatalog();
  const addItem = useCartStore((state) => state.addItem);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileSearch, setMobileSearch] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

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

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 md:py-8">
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
                  Verified Gear
                </Badge>
                <h1 className="text-h2 font-bold leading-tight uppercase text-text-primary">
                  {siteConfig.tagline}
                </h1>
                <p className="text-caption text-text-secondary">
                  Cameras, lenses &amp; consoles — order directly via WhatsApp.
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
                  Starting at {formatINR(promoLens.price)} — Tap to inspect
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
                <div className="space-y-1">
                  <p className="text-caption font-medium text-text-secondary">
                    {heroProduct.name}
                  </p>
                  <p className="text-caption text-text-muted">Starting at</p>
                  <p className="text-h2 font-bold text-text-primary">
                    {formatINR(heroProduct.price)}
                  </p>
                </div>
              ) : null}

              <div className="space-y-2 pt-2">
                <p className="text-sm font-medium text-lime">
                  Media &amp; Gaming Exchange
                </p>
                <h1 className="text-display font-bold uppercase tracking-tight text-text-primary">
                  {siteConfig.tagline}
                </h1>
                <p className="text-body text-text-secondary">
                  Trade, buy, and upgrade professional cameras, lenses, and gaming gear with direct WhatsApp confirmation.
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
                  className="block overflow-hidden rounded-card border border-border bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src="./images/products/hero-gear.jpg"
                    alt={`${heroProduct.brand} ${heroProduct.name} and gaming controller`}
                    className="h-64 w-full object-cover lg:w-80"
                  />
                </Link>
              </div>
            ) : null}
          </div>

          <div className="grid gap-5 md:col-span-4">
            {promoLens ? (
              <Link
                to={`/products/${promoLens.id}`}
                className="group flex items-center justify-between gap-4 rounded-card-lg border border-border bg-surface p-5 transition-colors hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-2">
                  <p className="text-h3 font-semibold text-text-primary group-hover:text-lime">
                    {promoLens.name}
                  </p>
                  <p className="text-caption text-text-secondary">
                    {promoLens.shortSpecs}
                  </p>
                  <p className="text-base font-bold text-lime">
                    {formatINR(promoLens.price)}
                  </p>
                </div>
                <div className="relative shrink-0">
                  <img
                    src={promoLens.images[0]}
                    alt={promoLens.name}
                    className="size-24 rounded-input border border-border object-cover"
                  />
                  <span className="mt-2 flex justify-end text-text-secondary group-hover:text-lime">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ) : null}

            {promoConsole ? (
              <Link
                to={`/products/${promoConsole.id}`}
                className="group flex items-center justify-between gap-4 rounded-card-lg border border-border bg-surface p-5 transition-colors hover:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-2">
                  <p className="text-h3 font-semibold text-text-primary group-hover:text-lime">
                    Next-Gen Console
                  </p>
                  <p className="text-caption text-text-secondary">
                    {promoConsole.name}
                  </p>
                  <p className="text-base font-bold text-lime">
                    {formatINR(promoConsole.price)}
                  </p>
                </div>
                <div className="relative shrink-0">
                  <img
                    src={promoConsole.images[0]}
                    alt={promoConsole.name}
                    className="size-24 rounded-input border border-border object-cover"
                  />
                  <span className="mt-2 flex justify-end text-text-secondary group-hover:text-lime">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ) : null}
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

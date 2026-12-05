import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  PackageX,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  EmptyState,
  PageMeta,
  PriceTag,
  ProductCard,
  QuantityStepper,
  RatingStars,
} from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { cn } from '@/lib/utils';
import { openProductWhatsApp } from '@/lib/whatsapp';
import { useCartStore } from '@/store/cartStore';

/**
 * Product detail page featuring multi-image thumbnail gallery, pricing,
 * WhatsApp instant buy CTA, cart actions, and tabbed Details/Shipping/Reviews.
 */
export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <ProductDetailView key={id ?? 'missing'} id={id} />;
}

function ProductDetailView({ id }: { id?: string }) {
  const { products } = useCatalog();
  const addItem = useCartStore((state) => state.addItem);
  const { showToast } = useToast();

  const product = products.find((item) => item.id === id);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <PageShell>
        <PageMeta title={`Product Not Found — ${siteConfig.name}`} />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon={<PackageX className="size-7" aria-hidden="true" />}
            title="Product not found"
            description="This item may have been removed or the link may be outdated."
            action={
              <Button asChild>
                <Link to="/products">
                  <ArrowLeft aria-hidden="true" />
                  Browse Catalog
                </Link>
              </Button>
            }
          />
        </div>
      </PageShell>
    );
  }

  const images =
    product.images.length > 0
      ? product.images
      : ['./images/products/angle-detail.svg'];
  const activeImage = images[selectedImageIdx] ?? images[0];
  const isOutOfStock = product.stockStatus === 'Out of Stock';

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    showToast({
      title: 'Added to cart',
      description: `${product.name} (${quantity}) added to your cart.`,
    });
  };

  return (
    <PageShell>
      <PageMeta
        title={`${product.name} — ${siteConfig.name}`}
        description={product.shortSpecs}
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 md:py-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-caption text-text-secondary"
        >
          <Link to="/" className="hover:text-lime">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link to="/products" className="hover:text-lime">
            Products
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link
            to={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-lime"
          >
            {product.category}
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="line-clamp-1 text-text-primary">{product.name}</span>
        </nav>

        {/* Top Detail Split */}
        <section className="grid gap-8 lg:grid-cols-12">
          {/* Gallery */}
          <div className="space-y-4 lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-card-lg border border-border bg-surface">
              <img
                src={activeImage}
                alt={`${product.brand} ${product.name}`}
                className="size-full object-cover"
              />
            </div>

            {images.length > 1 ? (
              <div
                className="flex flex-wrap gap-3"
                role="group"
                aria-label="Product thumbnails"
              >
                {images.map((imgUrl, index) => {
                  const isSelected = index === selectedImageIdx;
                  return (
                    <button
                      key={`${imgUrl}-${index}`}
                      type="button"
                      onClick={() => setSelectedImageIdx(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={isSelected}
                      className={cn(
                        'size-20 overflow-hidden rounded-input border-2 bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        isSelected
                          ? 'border-lime'
                          : 'border-border hover:border-text-muted',
                      )}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        className="size-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Info & Actions */}
          <div className="flex flex-col justify-between gap-6 rounded-card-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{product.brand}</Badge>
                <Badge variant="outline">{product.category}</Badge>
                <Badge
                  variant={
                    isOutOfStock
                      ? 'destructive'
                      : product.stockStatus === 'Pre Order'
                        ? 'secondary'
                        : 'default'
                  }
                >
                  {product.stockStatus}
                </Badge>
              </div>

              <div className="space-y-2">
                <h1 className="text-h1 font-bold text-text-primary">
                  {product.name}
                </h1>
                <p className="text-body text-text-secondary">
                  {product.shortSpecs}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4">
                <PriceTag
                  price={product.price}
                  oldPrice={product.oldPrice}
                  size="lg"
                />
                <RatingStars rating={product.rating} />
              </div>

              <Separator className="bg-border" />

              <p className="text-body leading-relaxed text-text-secondary">
                {product.description}
              </p>

              {product.tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="space-y-4 pt-2">
              {isOutOfStock ? (
                <p className="rounded-input border border-danger/40 bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                  Currently out of stock. Check back soon or message us on WhatsApp for restock alerts.
                </p>
              ) : null}

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-text-secondary">
                  Quantity
                </span>
                <QuantityStepper
                  value={quantity}
                  onChange={setQuantity}
                  disabled={isOutOfStock}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  type="button"
                  size="lg"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                >
                  <ShoppingBag aria-hidden="true" />
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  disabled={isOutOfStock}
                  onClick={() => {
                    const result = openProductWhatsApp(product, quantity);
                    if (result.demoMode) {
                      showToast({
                        title: 'Demo Mode Active',
                        description:
                          'Direct WhatsApp ordering is disabled on this public demo. Use Add to Cart to test checkout.',
                        variant: 'info',
                      });
                    }
                  }}
                  className="border-lime/60 text-lime hover:border-lime hover:bg-lime hover:text-on-lime"
                >
                  <MessageCircle aria-hidden="true" />
                  Buy on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Details, Shipping, Reviews Tabs */}
        <section className="rounded-card-lg border border-border bg-surface p-6">
          <Tabs defaultValue="details" className="space-y-4">
            <TabsList className="h-auto flex-wrap gap-2 bg-surface-raised p-1.5 rounded-pill">
              <TabsTrigger
                value="details"
                className="min-h-10 rounded-pill px-5 data-[state=active]:bg-lime data-[state=active]:text-on-lime"
              >
                Details
              </TabsTrigger>
              <TabsTrigger
                value="shipping"
                className="min-h-10 rounded-pill px-5 data-[state=active]:bg-lime data-[state=active]:text-on-lime"
              >
                Shipping
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="min-h-10 rounded-pill px-5 data-[state=active]:bg-lime data-[state=active]:text-on-lime"
              >
                Reviews
              </TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-3 text-body text-text-secondary">
              <h2 className="text-h3 font-semibold text-text-primary">
                Key Specifications &amp; Inspection
              </h2>
              <p>{product.description}</p>
              <ul className="grid gap-2 pt-2 sm:grid-cols-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>Brand: {product.brand}</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>Category: {product.category}</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-lime" aria-hidden="true" />
                  <span>Highlights: {product.shortSpecs}</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="size-4 text-lime" aria-hidden="true" />
                  <span>MaazHub Quality Verified</span>
                </li>
              </ul>
            </TabsContent>

            <TabsContent value="shipping" className="space-y-3 text-body text-text-secondary">
              <h2 className="text-h3 font-semibold text-text-primary">
                WhatsApp Order Confirmation &amp; Delivery
              </h2>
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
                <p>
                  After placing your order, our team messages you directly on WhatsApp to confirm final availability, UAE courier charges (or free local pickup in Dubai), and bank transfer, payment link, or cash-on-delivery options.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-h3 font-semibold text-text-primary">
                  Verified Buyer Rating
                </h2>
                <RatingStars rating={product.rating} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-card border border-border bg-surface-raised p-4">
                  <p className="text-sm font-semibold text-text-primary">
                    Tariq A. — Dubai
                  </p>
                  <p className="mt-1 text-caption text-text-secondary">
                    Quick WhatsApp confirmation and clean packaging. Gear matched the specs exactly.
                  </p>
                </div>
                <div className="rounded-card border border-border bg-surface-raised p-4">
                  <p className="text-sm font-semibold text-text-primary">
                    Zaid M. — Abu Dhabi
                  </p>
                  <p className="mt-1 text-caption text-text-secondary">
                    Smooth trade-in and fast dispatch. Very responsive on WhatsApp.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-pill bg-lime" aria-hidden="true" />
              <h2 className="text-h2 font-bold text-text-primary">
                More in {product.category}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onAddToCart={(selected) => {
                    addItem(selected.id, 1);
                    showToast({
                      title: 'Added to cart',
                      description: `${selected.name} added to your cart.`,
                    });
                  }}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </PageShell>
  );
}

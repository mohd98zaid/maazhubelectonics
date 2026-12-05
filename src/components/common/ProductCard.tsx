import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getDiscountPercent } from '@/lib/productService';
import { cn } from '@/lib/utils';
import type { Product } from '@/types/store';
import { PriceTag } from './PriceTag';
import { RatingStars } from './RatingStars';

export interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  showQuickView?: boolean;
  className?: string;
}

/**
 * Storefront product card with studio image container, brand/rating meta row,
 * AED price row, and quick actions.
 */
export function ProductCard({
  product,
  onQuickView,
  onAddToCart,
  showQuickView = false,
  className,
}: ProductCardProps) {
  const isOutOfStock = product.stockStatus === 'Out of Stock';
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const imageSrc = product.images[0] ?? './images/products/angle-detail.svg';

  return (
    <article
      className={cn(
        'group flex flex-col justify-between rounded-card border border-border bg-surface p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime/50 sm:p-4',
        className,
      )}
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-input bg-surface-raised">
          <Link
            to={`/products/${product.id}`}
            className="block size-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={imageSrc}
              alt={`${product.brand} ${product.name}`}
              loading="lazy"
              className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </Link>

          <div className="pointer-events-none absolute top-2 left-2 flex flex-wrap gap-1.5">
            {isOutOfStock ? (
              <Badge variant="destructive">Out of Stock</Badge>
            ) : product.stockStatus === 'Pre Order' ? (
              <Badge variant="secondary">Pre Order</Badge>
            ) : discount ? (
              <Badge>{discount}% OFF</Badge>
            ) : null}
          </div>

          {onAddToCart ? (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              disabled={isOutOfStock}
              aria-label={`Add ${product.name} to cart`}
              className="absolute top-2 right-2 inline-flex size-11 items-center justify-center rounded-pill border border-border bg-bg/90 text-text-primary shadow-sm transition-colors hover:border-lime hover:bg-lime hover:text-on-lime disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-9"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-caption font-medium text-text-muted">
              {product.brand}
            </span>
            <RatingStars rating={product.rating} className="shrink-0" />
          </div>

          <Link
            to={`/products/${product.id}`}
            className="block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <h3 className="line-clamp-1 text-sm font-semibold text-text-primary transition-colors group-hover:text-lime sm:text-base">
              {product.name}
            </h3>
          </Link>

          <p className="line-clamp-1 text-caption text-text-secondary">
            {product.shortSpecs}
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-2.5">
        <PriceTag
          price={product.price}
          oldPrice={product.oldPrice}
          size="sm"
          showDiscountBadge={false}
        />

        {showQuickView && onQuickView ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onQuickView(product)}
            className="min-h-11 w-full rounded-pill border-border text-xs font-semibold hover:border-lime hover:text-lime sm:min-h-9"
          >
            Quick View
          </Button>
        ) : product.tags[0] ? (
          <p className="text-caption text-text-muted">{product.tags[0]}</p>
        ) : null}
      </div>
    </article>
  );
}

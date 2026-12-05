import { useState } from 'react';
import { ExternalLink, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/lib/toastContext';
import { openProductWhatsApp } from '@/lib/whatsapp';
import type { Product } from '@/types/store';
import { PriceTag } from './PriceTag';
import { QuantityStepper } from './QuantityStepper';
import { RatingStars } from './RatingStars';

export interface QuickViewDialogProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

/**
 * Modal preview displaying product highlights, quantity selector, and direct cart/WhatsApp CTAs.
 */
export function QuickViewDialog({
  product,
  open,
  onOpenChange,
  onAddToCart,
}: QuickViewDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const { showToast } = useToast();

  if (!product) return null;

  const isOutOfStock = product.stockStatus === 'Out of Stock';
  const imageSrc = product.images[0] ?? './images/products/angle-detail.svg';

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setQuantity(1);
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent
        key={product.id}
        className="max-h-[90vh] overflow-y-auto rounded-card-lg border-border bg-surface p-6 text-text-primary sm:max-w-3xl"
      >
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.brand}</Badge>
            <Badge
              variant={
                isOutOfStock
                  ? 'destructive'
                  : product.stockStatus === 'Pre Order'
                    ? 'outline'
                    : 'default'
              }
            >
              {product.stockStatus}
            </Badge>
          </div>
          <DialogTitle className="pt-1 text-h2 font-bold text-text-primary">
            {product.name}
          </DialogTitle>
          <DialogDescription className="text-text-secondary">
            {product.shortSpecs}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-card bg-surface-raised">
            <img
              src={imageSrc}
              alt={`${product.brand} ${product.name}`}
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <PriceTag price={product.price} oldPrice={product.oldPrice} size="lg" />
                <RatingStars rating={product.rating} />
              </div>
              <p className="text-body text-text-secondary">{product.description}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-caption font-medium text-text-secondary">
                  Quantity
                </span>
                <QuantityStepper
                  value={quantity}
                  onChange={setQuantity}
                  disabled={isOutOfStock}
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Button
                  type="button"
                  className="w-full"
                  disabled={isOutOfStock}
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onOpenChange(false);
                  }}
                >
                  <ShoppingBag aria-hidden="true" />
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  disabled={isOutOfStock}
                  onClick={() => {
                    const result = openProductWhatsApp(product, quantity);
                    if (result.demoMode) {
                      showToast({
                        title: 'Demo Mode Active',
                        description:
                          'Direct WhatsApp ordering is disabled on this public demo.',
                        variant: 'info',
                      });
                    }
                  }}
                >
                  <MessageCircle aria-hidden="true" />
                  Buy on WhatsApp
                </Button>
              </div>

              <Button asChild variant="secondary" className="w-full">
                <Link
                  to={`/products/${product.id}`}
                  onClick={() => onOpenChange(false)}
                >
                  View Full Details
                  <ExternalLink aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

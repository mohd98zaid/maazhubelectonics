import { useState } from 'react';
import { Check, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { BrandLogo } from '@/components/common';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { formatINR, siteConfig } from '@/lib/site';

interface SwatchItem {
  name: string;
  token: string;
  hex: string;
  swatchClass: string;
}

const COLOR_SWATCHES: SwatchItem[] = [
  { name: 'Background', token: 'bg-bg', hex: '#0B0B0B', swatchClass: 'bg-bg' },
  { name: 'Card Surface', token: 'bg-surface', hex: '#151515', swatchClass: 'bg-surface' },
  { name: 'Raised Surface', token: 'bg-surface-raised', hex: '#1C1C1C', swatchClass: 'bg-surface-raised' },
  { name: 'Border', token: 'bg-border', hex: '#262626', swatchClass: 'bg-border' },
  { name: 'Accent Lime', token: 'bg-lime', hex: '#C6F135', swatchClass: 'bg-lime' },
  { name: 'Accent Hover', token: 'bg-lime-hover', hex: '#D4FF4A', swatchClass: 'bg-lime-hover' },
  { name: 'Text Primary', token: 'bg-text-primary', hex: '#FFFFFF', swatchClass: 'bg-text-primary' },
  { name: 'Text Secondary', token: 'bg-text-secondary', hex: '#A3A3A3', swatchClass: 'bg-text-secondary' },
  { name: 'Text Muted', token: 'bg-text-muted', hex: '#737373', swatchClass: 'bg-text-muted' },
  { name: 'Success Green', token: 'bg-success', hex: '#22C55E', swatchClass: 'bg-success' },
  { name: 'Danger Red', token: 'bg-danger', hex: '#EF4444', swatchClass: 'bg-danger' },
];

const CHIP_ITEMS = ['Cameras', 'Lenses', 'Consoles', 'Games', 'Accessories'] as const;

/**
 * Temporary /kit theme preview route showing buttons, chips, badges, inputs, and color swatches.
 */
export function KitPage() {
  const [selectedChip, setSelectedChip] = useState<string>('Cameras');

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <header className="sticky top-0 z-20 border-b border-border bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo to="/kit" />
            <Badge variant="secondary">UI Kit</Badge>
          </div>
          <p className="hidden text-caption text-text-secondary sm:block">
            {siteConfig.tagline}
          </p>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6">
        <section className="rounded-card-lg border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <Badge>
                <Sparkles aria-hidden="true" />
                Dark Theme Tokens
              </Badge>
              <h1 className="text-h1 font-bold tracking-tight text-text-primary">
                {siteConfig.name} Design Kit
              </h1>
              <p className="max-w-2xl text-body text-text-secondary">
                {siteConfig.description} Sample price formatting:{' '}
                <span className="font-semibold text-text-primary">
                  {formatINR(149990)}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-text-secondary">
              <Star className="size-4 fill-rating text-rating" aria-hidden="true" />
              <span className="font-semibold text-text-primary">4.9</span>
              <span>Verified Storefront</span>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-card border border-border bg-surface p-6">
            <h2 className="text-h3 font-semibold text-text-primary">Buttons</h2>
            <p className="mt-1 text-caption text-text-secondary">
              Pill-rounded controls with 44px minimum touch height.
            </p>
            <Separator className="my-4 bg-border" />
            <div className="flex flex-wrap items-center gap-3">
              <Button>
                <ShoppingBag aria-hidden="true" />
                Lime Primary
              </Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="secondary">Dark Button</Button>
              <Button variant="destructive">Danger</Button>
            </div>
          </div>

          <div className="rounded-card border border-border bg-surface p-6">
            <h2 className="text-h3 font-semibold text-text-primary">
              Chips &amp; Badges
            </h2>
            <p className="mt-1 text-caption text-text-secondary">
              Interactive category chips and status badges.
            </p>
            <Separator className="my-4 bg-border" />
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter chips">
                {CHIP_ITEMS.map((item) => {
                  const isActive = selectedChip === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedChip(item)}
                      aria-pressed={isActive}
                      className={
                        isActive
                          ? 'inline-flex min-h-11 items-center gap-1.5 rounded-pill bg-lime px-4 text-sm font-semibold text-on-lime transition-colors hover:bg-lime-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                          : 'inline-flex min-h-11 items-center gap-1.5 rounded-pill border border-border bg-surface-raised px-4 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                      }
                    >
                      {isActive ? <Check className="size-4" aria-hidden="true" /> : null}
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge>New Arrival</Badge>
                <Badge variant="secondary">Pre-Owned</Badge>
                <Badge variant="outline">Trade Eligible</Badge>
                <Badge variant="destructive">Low Stock</Badge>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-card border border-border bg-surface p-6">
          <h2 className="text-h3 font-semibold text-text-primary">Input Token</h2>
          <p className="mt-1 text-caption text-text-secondary">
            14px input radius on raised surface with accessible focus ring.
          </p>
          <div className="mt-4 max-w-md">
            <label htmlFor="kit-search" className="mb-2 block text-caption font-medium text-text-secondary">
              Search catalog
            </label>
            <Input
              id="kit-search"
              type="search"
              placeholder="Search cameras, lenses, PS5, Switch..."
            />
          </div>
        </section>

        <section className="rounded-card border border-border bg-surface p-6">
          <h2 className="text-h3 font-semibold text-text-primary">Color Swatches</h2>
          <p className="mt-1 text-caption text-text-secondary">
            Semantic CSS variables mapped to Tailwind theme tokens.
          </p>
          <Separator className="my-4 bg-border" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                className="flex flex-col gap-3 rounded-card border border-border bg-surface-raised p-4"
              >
                <div
                  className={`h-14 w-full rounded-input border border-border ${swatch.swatchClass}`}
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-text-primary">{swatch.name}</p>
                  <p className="text-caption text-text-secondary">{swatch.hex}</p>
                  <p className="text-caption text-text-muted">{swatch.token}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

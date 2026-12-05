import { useState, type FormEvent } from 'react';
import { Search, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { Input } from '@/components/ui/input';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import { selectCartCount, useCartStore } from '@/store/cartStore';

export interface NavbarProps {
  className?: string;
}

/**
 * Sticky top navigation bar with brand wordmark, category links, search, admin, and cart badge.
 */
export function Navbar({ className }: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const cartCount = useCartStore(selectCartCount);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    setSearchOpen(false);
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md',
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandLogo to="/" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {siteConfig.navLinks.map((item) => {
            const currentFull = `${location.pathname}${location.search}`;
            const isActive = currentFull === item.href;
            return (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                className={cn(
                  'rounded-pill px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'bg-surface-raised text-lime'
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-pill border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold tracking-wide text-text-secondary xl:inline-flex">
            UAE &middot; AED
          </span>
          {searchOpen ? (
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-1.5"
              role="search"
            >
              <Input
                type="search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search gear..."
                aria-label="Search products"
                className="h-10 w-40 sm:w-56"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex size-10 items-center justify-center rounded-pill text-text-secondary hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open product search"
              className="inline-flex size-11 items-center justify-center rounded-pill text-text-secondary transition-colors hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-10"
            >
              <Search className="size-5" aria-hidden="true" />
            </button>
          )}

          <Link
            to="/admin"
            aria-label="Seller Admin"
            title="Seller Admin"
            className="hidden size-10 items-center justify-center rounded-pill text-text-secondary transition-colors hover:bg-surface-raised hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:inline-flex"
          >
            <ShieldCheck className="size-5" aria-hidden="true" />
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart with ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            className="relative inline-flex size-11 items-center justify-center rounded-pill text-text-primary transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-10"
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 inline-flex min-w-5 items-center justify-center rounded-pill bg-lime px-1 text-[11px] font-bold text-on-lime">
                {cartCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>
    </header>
  );
}

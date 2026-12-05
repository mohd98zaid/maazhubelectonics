import { Home, LayoutGrid, Phone, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { selectCartCount, useCartStore } from '@/store/cartStore';

export interface MobileTabBarProps {
  className?: string;
}

/**
 * Persistent mobile bottom navigation bar with >= 44px touch targets and live cart badge.
 */
export function MobileTabBar({ className }: MobileTabBarProps) {
  const { pathname } = useLocation();
  const cartCount = useCartStore(selectCartCount);

  const items = [
    { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' },
    {
      label: 'Catalog',
      to: '/products',
      icon: LayoutGrid,
      match: (p: string) => p.startsWith('/products'),
    },
    {
      label: 'Cart',
      to: '/cart',
      icon: ShoppingBag,
      badge: cartCount,
      match: (p: string) => p.startsWith('/cart') || p.startsWith('/checkout'),
    },
    {
      label: 'Contact',
      to: '/contact',
      icon: Phone,
      match: (p: string) => p.startsWith('/contact'),
    },
    {
      label: 'Admin',
      to: '/admin',
      icon: ShieldCheck,
      match: (p: string) => p.startsWith('/admin'),
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-2 py-1.5 backdrop-blur-md md:hidden',
        className,
      )}
    >
      <ul className="mx-auto flex max-w-md items-center justify-around">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                className={cn(
                  'relative flex min-h-11 min-w-12 flex-col items-center justify-center gap-0.5 rounded-pill px-3 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'bg-lime text-on-lime font-semibold'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span
                    className={cn(
                      'absolute top-0.5 right-1 inline-flex min-w-4 items-center justify-center rounded-pill px-1 text-[10px] font-bold',
                      active
                        ? 'bg-bg text-lime'
                        : 'bg-lime text-on-lime',
                    )}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

const CURRENT_YEAR = new Date().getFullYear();

export interface FooterProps {
  className?: string;
}

/**
 * Multi-column storefront footer with brand details, link groups, and legal links.
 */
export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        'border-t border-border bg-bg pb-24 pt-12 text-text-secondary md:pb-10',
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-1">
            <BrandLogo to="/" />
            <p className="text-sm font-medium text-text-primary">
              {siteConfig.tagline}
            </p>
            <p className="text-caption text-text-secondary">
              Buy, sell, and trade verified cameras, lenses, consoles, games, and accessories.
            </p>
            <p className="text-caption">
              Email:{' '}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-text-primary underline-offset-4 hover:text-lime hover:underline"
              >
                {siteConfig.supportEmail}
              </a>
            </p>
          </div>

          {siteConfig.footerGroups.map((group) => (
            <div key={group.title} className="space-y-3">
              <h2 className="text-sm font-semibold text-text-primary">
                {group.title}
              </h2>
              <ul className="space-y-2 text-caption">
                {group.links.map((item) => {
                  const isExternal = item.href.startsWith('http');
                  return (
                    <li key={item.label}>
                      {isExternal ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-sm transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={item.href}
                          onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}
                          className="rounded-sm transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-caption sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-5">
            <Link to="/terms" className="hover:text-lime">
              Terms of Service
            </Link>
            <Link to="/returns" className="hover:text-lime">
              Return Policy
            </Link>
            <Link to="/about" className="hover:text-lime">
              About
            </Link>
            <Link to="/contact" className="hover:text-lime">
              Contact
            </Link>
          </div>
          <p className="text-text-muted">
            &copy; {CURRENT_YEAR} {siteConfig.name} ({siteConfig.domain}). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

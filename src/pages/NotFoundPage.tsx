import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

/**
 * 404 Not Found fallback page.
 */
export function NotFoundPage() {
  return (
    <PageShell>
      <PageMeta title={`Page Not Found — ${siteConfig.name}`} />
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-12 text-center">
        <div className="flex max-w-md flex-col items-center gap-4 rounded-card-lg border border-border bg-surface p-8">
          <p className="text-display font-bold text-lime">404</p>
          <h1 className="text-h2 font-semibold text-text-primary">
            Page not found
          </h1>
          <p className="text-body text-text-secondary">
            The route you requested doesn&apos;t exist on {siteConfig.name}. Browse our catalog or return home.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/">
                <ArrowLeft aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

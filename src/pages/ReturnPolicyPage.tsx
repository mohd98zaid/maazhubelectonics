import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

/**
 * Return and replacement policy page for MaazHub.
 */
export function ReturnPolicyPage() {
  return (
    <PageShell>
      <PageMeta
        title={`Return Policy — ${siteConfig.name}`}
        description={`Return and inspection policy for ${siteConfig.name} (${siteConfig.domain}).`}
      />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
          <h1 className="text-h1 font-bold text-text-primary">Return Policy</h1>
        </div>

        <div className="space-y-5 rounded-card-lg border border-border bg-surface p-6 text-body text-text-secondary sm:p-8">
          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              7-Day Verification Window
            </h2>
            <p>
              If an item arrives damaged, incomplete, or differs materially from the condition confirmed on WhatsApp, contact us within 7 days of delivery with an unboxing video and your Order ID.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              Eligibility Requirements
            </h2>
            <p>
              Returned cameras, lenses, consoles, and accessories must include all original accessories, serial numbers, and packaging sent with the shipment. Sealed game discs must remain unopened unless defective on arrival.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              How to Request a Return
            </h2>
            <p>
              Message us on WhatsApp or email{' '}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-lime hover:underline"
              >
                {siteConfig.supportEmail}
              </a>{' '}
              with your Order ID so our team can arrange pickup and replacement or refund.
            </p>
          </section>

          <div className="pt-2">
            <Button asChild variant="outline">
              <Link to="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { siteConfig } from '@/lib/site';

/**
 * Terms of Service page for MaazHub WhatsApp-confirmed orders.
 */
export function TermsPage() {
  return (
    <PageShell>
      <PageMeta
        title={`Terms of Service — ${siteConfig.name}`}
        description={`Terms of Service for orders and trade-ins on ${siteConfig.domain}.`}
      />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
          <h1 className="text-h1 font-bold text-text-primary">
            Terms of Service
          </h1>
        </div>

        <div className="space-y-5 rounded-card-lg border border-border bg-surface p-6 text-body text-text-secondary sm:p-8">
          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              1. Order Requests &amp; Confirmation
            </h2>
            <p>
              Placing an order on {siteConfig.domain} submits an order inquiry via WhatsApp. Orders are confirmed only after our seller verifies stock availability, final pricing, and delivery timelines with you on WhatsApp.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              2. Pricing &amp; Payment
            </h2>
            <p>
              All catalog prices are displayed in UAE Dirhams (AED). Accepted payment methods (bank transfer, payment link, or cash on delivery where eligible) are finalized directly during WhatsApp confirmation.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              3. Pre-Owned &amp; Trade-In Gear
            </h2>
            <p>
              Pre-owned cameras, lenses, and consoles undergo functional inspection prior to dispatch. Trade-in valuations are preliminary until physical inspection is completed.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-h3 font-semibold text-text-primary">
              4. Contact
            </h2>
            <p>
              Questions about these terms may be sent to{' '}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-lime hover:underline"
              >
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  );
}

import { Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { openGeneralWhatsApp } from '@/lib/whatsapp';

/**
 * Contact page with direct WhatsApp button and support email.
 */
export function ContactPage() {
  const [searchParams] = useSearchParams();
  const topic = searchParams.get('topic') ?? undefined;
  const { showToast } = useToast();

  return (
    <PageShell>
      <PageMeta
        title={`Contact Us — ${siteConfig.name}`}
        description={`Reach ${siteConfig.name} on WhatsApp or via ${siteConfig.supportEmail}.`}
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary">
              Contact {siteConfig.name}
            </h1>
          </div>
          <p className="text-body text-text-secondary">
            Questions about stock, trade-in quotes, wholesale orders, or an existing WhatsApp order? Reach our team directly.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <MessageCircle className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                WhatsApp Support &amp; Trade-Ins
              </h2>
              <p className="text-body text-text-secondary">
                Fastest way to verify product condition photos, negotiate trade-in upgrades, or request wholesale quotes.
              </p>
            </div>
            <Button
              type="button"
              size="lg"
              onClick={() => {
                const result = openGeneralWhatsApp(topic);
                if (result.demoMode) {
                  showToast({
                    title: 'Demo Mode Active',
                    description:
                      'WhatsApp dispatch is disabled on this non-commercial demo.',
                    variant: 'info',
                  });
                }
              }}
            >
              <MessageCircle aria-hidden="true" />
              Message on WhatsApp
            </Button>
          </section>

          <section className="flex flex-col justify-between gap-4 rounded-card-lg border border-border bg-surface p-6">
            <div className="space-y-2">
              <div className="inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
                <Mail className="size-6" aria-hidden="true" />
              </div>
              <h2 className="text-h3 font-semibold text-text-primary">
                Email Support
              </h2>
              <p className="text-body text-text-secondary">
                For order receipts, warranty questions, or bulk studio inquiries, write to our support desk.
              </p>
              <p className="pt-1 text-base font-semibold text-lime">
                {siteConfig.supportEmail}
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <a href={`mailto:${siteConfig.supportEmail}`}>Send Email</a>
            </Button>
          </section>
        </div>

        <div className="flex items-start gap-3 rounded-card border border-border bg-surface p-5 text-caption text-text-secondary">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
          <p>
            Support hours: Monday to Saturday, 10:00 AM – 8:00 PM IST. Please include your Order ID (e.g. <code className="text-text-primary">MH...</code>) if following up on a recent request.
          </p>
        </div>
      </div>
    </PageShell>
  );
}

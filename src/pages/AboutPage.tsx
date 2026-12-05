import { Camera, Gamepad2, MessageCircle, Repeat } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

/**
 * About MaazHub page describing the buy, sell, trade, and WhatsApp order workflow.
 */
export function AboutPage() {
  return (
    <PageShell>
      <PageMeta
        title={`About Us — ${siteConfig.name}`}
        description={`Learn about ${siteConfig.name} (${siteConfig.domain}) — buy, sell, and trade cameras, lenses, consoles, and accessories.`}
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
            <h1 className="text-h1 font-bold text-text-primary">
              About {siteConfig.name}
            </h1>
          </div>
          <p className="text-body text-text-secondary">
            {siteConfig.name} ({siteConfig.domain}) is built for photographers, filmmakers, and gamers across the UAE to buy, sell, and trade gear with transparent WhatsApp confirmation.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Camera className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Inspected Camera Gear
            </h2>
            <p className="text-caption text-text-secondary">
              Mirrorless bodies, cinema rigs, prime lenses, and zoom glass checked for clean optics and reliable autofocus.
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Gamepad2 className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Consoles, Games &amp; Rigs
            </h2>
            <p className="text-caption text-text-secondary">
              Next-gen consoles, handhelds, physical editions, controllers, headsets, and sim-racing setups tested before dispatch.
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <Repeat className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Buy, Sell &amp; Trade
            </h2>
            <p className="text-caption text-text-secondary">
              Upgrade your kit by trading in existing cameras, lenses, or consoles for instant value toward your next setup.
            </p>
          </div>

          <div className="space-y-2 rounded-card border border-border bg-surface p-5">
            <MessageCircle className="size-6 text-lime" aria-hidden="true" />
            <h2 className="text-h3 font-semibold text-text-primary">
              Direct WhatsApp Ordering
            </h2>
            <p className="text-caption text-text-secondary">
              No complicated checkout hurdles. Place your order request online and confirm pricing, payment, and shipping directly with our team on WhatsApp.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/products">Explore Catalog</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/contact">Contact Team</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}

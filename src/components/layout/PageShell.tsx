import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { FloatingWhatsAppButton } from './FloatingWhatsAppButton';
import { Footer } from './Footer';
import { MobileTabBar } from './MobileTabBar';
import { Navbar } from './Navbar';

export interface PageShellProps {
  children: ReactNode;
  hideFooter?: boolean;
  hideFloatingWhatsApp?: boolean;
  className?: string;
}

/**
 * Standard storefront layout shell combining sticky Navbar, main area, Footer, MobileTabBar, and WhatsApp chat.
 */
export function PageShell({
  children,
  hideFooter = false,
  hideFloatingWhatsApp = false,
  className,
}: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text-primary">
      <Navbar />
      <main className={cn('flex-1', className)}>{children}</main>
      {!hideFooter ? <Footer /> : null}
      <MobileTabBar />
      {!hideFloatingWhatsApp ? <FloatingWhatsAppButton /> : null}
    </div>
  );
}

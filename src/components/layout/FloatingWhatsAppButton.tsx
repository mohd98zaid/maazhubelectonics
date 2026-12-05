import { MessageCircle } from 'lucide-react';
import { useToast } from '@/lib/toastContext';
import { openGeneralWhatsApp } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

export interface FloatingWhatsAppButtonProps {
  className?: string;
}

/**
 * Floating WhatsApp action button shown across storefront pages for general inquiries.
 */
export function FloatingWhatsAppButton({
  className,
}: FloatingWhatsAppButtonProps) {
  const { showToast } = useToast();

  const handleClick = () => {
    const result = openGeneralWhatsApp();
    if (result.demoMode) {
      showToast({
        title: 'Demo Mode Active',
        description:
          'WhatsApp inquiries are disabled on this non-commercial demo.',
        variant: 'info',
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chat with MaazHub on WhatsApp"
      className={cn(
        'fixed right-4 bottom-20 z-30 inline-flex min-h-11 items-center gap-2 rounded-pill bg-lime px-3.5 py-2.5 text-xs font-semibold text-on-lime shadow-xl transition-colors hover:bg-lime-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:right-6 md:bottom-6',
        className,
      )}
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </button>
  );
}

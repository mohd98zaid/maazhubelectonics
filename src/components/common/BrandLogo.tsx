import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  className?: string;
  to?: string;
}

/**
 * Text-only brand wordmark rendering "Maaz" in primary white and "Hub" in accent lime.
 */
export function BrandLogo({ className, to = '/' }: BrandLogoProps) {
  return (
    <Link
      to={to}
      aria-label="MaazHub home"
      className={cn(
        'inline-flex items-center text-xl font-bold tracking-tight text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-pill px-1',
        className,
      )}
    >
      <span>Maaz</span>
      <span className="text-lime">Hub</span>
    </Link>
  );
}

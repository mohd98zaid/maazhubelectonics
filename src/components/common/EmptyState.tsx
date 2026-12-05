import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Centered empty state card with icon, explanation, and optional call-to-action.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-card-lg border border-border bg-surface px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-4 inline-flex size-14 items-center justify-center rounded-pill border border-border bg-surface-raised text-lime">
        {icon}
      </div>
      <h2 className="text-h3 font-semibold text-text-primary">{title}</h2>
      <p className="mt-2 max-w-md text-body text-text-secondary">
        {description}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface OrderProgressStepsProps {
  currentStep: 1 | 2 | 3;
  className?: string;
}

const STEPS = [
  { step: 1, label: 'Cart' },
  { step: 2, label: 'Order Details' },
  { step: 3, label: 'Confirmation' },
] as const;

/**
 * Clean 3-step checkout flow indicator for Cart, Order Form, and Confirmation pages.
 */
export function OrderProgressSteps({
  currentStep,
  className,
}: OrderProgressStepsProps) {
  return (
    <nav
      aria-label="Checkout progress"
      className={cn(
        'flex flex-wrap items-center gap-2 rounded-card border border-border bg-surface p-3 sm:gap-3 sm:px-5',
        className,
      )}
    >
      {STEPS.map((item, idx) => {
        const isDone = item.step < currentStep;
        const isActive = item.step === currentStep;
        return (
          <div key={item.step} className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'inline-flex size-7 items-center justify-center rounded-pill text-xs font-bold transition-colors',
                  isDone || isActive
                    ? 'bg-lime text-on-lime'
                    : 'border border-border bg-surface-raised text-text-muted',
                )}
              >
                {isDone ? <Check className="size-3.5" aria-hidden="true" /> : item.step}
              </span>
              <span
                className={cn(
                  'text-caption font-medium sm:text-sm',
                  isActive
                    ? 'font-semibold text-text-primary'
                    : isDone
                      ? 'text-lime'
                      : 'text-text-muted',
                )}
              >
                {item.label}
              </span>
            </div>
            {idx < STEPS.length - 1 ? (
              <span
                aria-hidden="true"
                className="h-px w-4 bg-border sm:w-8"
              />
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

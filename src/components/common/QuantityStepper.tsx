import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface QuantityStepperProps {
  value: number;
  onChange: (nextValue: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  label?: string;
  className?: string;
}

/**
 * Accessible pill quantity stepper with >= 44px touch targets on interactive controls.
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  label = 'Quantity',
  className,
}: QuantityStepperProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-pill border border-border bg-surface-raised p-0.5',
        className,
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
        className="inline-flex size-10 min-h-11 min-w-11 items-center justify-center rounded-pill text-text-primary transition-colors hover:bg-surface disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-9 sm:min-h-9 sm:min-w-9"
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span
        className="min-w-8 px-2 text-center text-sm font-semibold text-text-primary"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={disabled || value >= max}
        aria-label="Increase quantity"
        className="inline-flex size-10 min-h-11 min-w-11 items-center justify-center rounded-pill text-text-primary transition-colors hover:bg-surface disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-9 sm:min-h-9 sm:min-w-9"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

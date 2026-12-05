import { useCallback, useState, type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import {
  ToastContext,
  type ToastPayload,
  type ToastVariant,
} from '@/lib/toastContext';
import { cn } from '@/lib/utils';

interface ToastRecord extends ToastPayload {
  id: string;
  variant: ToastVariant;
}

export interface ToastProviderProps {
  children: ReactNode;
}

/**
 * Provides lightweight token-styled toast notifications for cart and order actions.
 */
export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (payload: ToastPayload) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const record: ToastRecord = {
        ...payload,
        id,
        variant: payload.variant ?? 'success',
      };
      setToasts((prev) => [...prev.slice(-2), record]);
      window.setTimeout(() => dismiss(id), 3500);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-4 bottom-20 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 md:bottom-6"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-card border bg-surface-raised p-4 shadow-xl',
              toast.variant === 'error' ? 'border-danger/60' : 'border-border',
            )}
          >
            {toast.variant === 'error' ? (
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
            ) : toast.variant === 'info' ? (
              <Info className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden="true" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-text-primary">{toast.title}</p>
              {toast.description ? (
                <p className="mt-0.5 text-caption text-text-secondary">
                  {toast.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss notification"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-pill text-text-secondary hover:bg-surface hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

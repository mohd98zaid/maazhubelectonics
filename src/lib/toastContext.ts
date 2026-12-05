import { createContext, useContext } from 'react';

export type ToastVariant = 'success' | 'info' | 'error';

export interface ToastPayload {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

export interface ToastContextValue {
  showToast: (payload: ToastPayload) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}

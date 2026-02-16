import { useState, useCallback } from 'react';

interface ToastOptions {
  title?: string;
  description?: string;
  duration?: number;
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastOptions[]>([]);

  const toast = useCallback((options: ToastOptions) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { ...options, id }]);
    
    // Auto-dismiss after duration
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => (t as ToastOptions & { id: number }).id !== id));
    }, options.duration || 5000);
    
    return id;
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => (t as ToastOptions & { id: number }).id !== id));
  }, []);

  return { toast, toasts, dismiss };
}

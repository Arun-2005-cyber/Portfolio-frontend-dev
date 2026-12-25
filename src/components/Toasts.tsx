import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

type Variant = 'success' | 'danger' | 'info';
type ToastItem = { id: number; variant: Variant; title: string; message?: string };
type Notify = (t: Omit<ToastItem, 'id'>) => void;

const ToastContext = createContext<{ notify: Notify }>({ notify: () => undefined });

export function useToast() {
  return useContext(ToastContext);
}

/** Visible, screen-reader friendly messages for successes and failures. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const counter = useRef(0);
  const notify = useCallback<Notify>((t) => {
    counter.current += 1;
    const id = counter.current;
    setItems((list) => [...list.slice(-2), { ...t, id }]);
  }, []);
  const dismiss = useCallback((id: number) => setItems((list) => list.filter((x) => x.id !== id)), []);
  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer position="bottom-center" className="app-toasts p-3" style={{ zIndex: 1090, position: 'fixed' }}>
        {items.map((t) => (
          <Toast
            key={t.id}
            className={`toast-${t.variant}`}
            onClose={() => dismiss(t.id)}
            show
            autohide
            delay={t.variant === 'danger' ? 8000 : 3500}
            role={t.variant === 'danger' ? 'alert' : 'status'}
            aria-live={t.variant === 'danger' ? 'assertive' : 'polite'}
          >
            <Toast.Header>
              <strong className="me-auto">{t.title}</strong>
            </Toast.Header>
            {t.message ? <Toast.Body>{t.message}</Toast.Body> : null}
          </Toast>
        ))}
      </ToastContainer>
    </ToastContext.Provider>
  );
}

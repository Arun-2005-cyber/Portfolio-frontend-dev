import { useEffect } from 'react';
import { reportError } from '../lib/report';
import { useToast } from './Toasts';

/** Shows a friendly message for errors that React cannot catch (event handlers, promises). */
export default function GlobalErrors() {
  const { notify } = useToast();
  useEffect(() => {
    let lastShown = 0;
    const show = (error: unknown) => {
      reportError(error, 'global');
      const now = Date.now();
      if (now - lastShown < 5000) return; // never spam the visitor
      lastShown = now;
      notify({ variant: 'danger', title: 'Something went wrong', message: 'An unexpected error occurred. If it keeps happening, please reload the page.' });
    };
    const onError = (e: ErrorEvent) => {
      if (/ResizeObserver loop/i.test(e.message)) return; // harmless browser notice
      show(e.error ?? e.message);
    };
    const onRejection = (e: PromiseRejectionEvent) => show(e.reason);
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, [notify]);
  return null;
}

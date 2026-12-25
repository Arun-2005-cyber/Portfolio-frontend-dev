import { CASE_PATH } from './site';

/** Route-level code splitting. Home is bundled eagerly so the first paint never waits on a chunk. */
export const loaders = {
  '/about': () => import('../pages/About'),
  '/skills': () => import('../pages/Skills'),
  '/projects': () => import('../pages/Projects'),
  '/contact': () => import('../pages/Contact'),
  [CASE_PATH]: () => import('../pages/CaseStudy'),
} as const;

export function prefetchRoute(path: string): void {
  const load = (loaders as Record<string, (() => Promise<unknown>) | undefined>)[path];
  if (load) load().catch(() => undefined); // a failed prefetch is silent; the real navigation shows the error state
}

/** Warm every route chunk when the browser is idle so navigation feels instant. */
export function prefetchAllWhenIdle(): void {
  const run = () => (Object.keys(loaders) as string[]).forEach(prefetchRoute);
  const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(run, { timeout: 4000 });
  else window.setTimeout(run, 2000);
}

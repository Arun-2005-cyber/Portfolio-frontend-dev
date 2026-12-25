import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { useScrollEffects } from '../lib/hooks';
import { prefetchAllWhenIdle } from '../lib/routes';
import ErrorBoundary from './ErrorBoundary';
import Footer from './Footer';
import Header from './Header';
import OfflineBanner from './OfflineBanner';
import PageLoader from './PageLoader';

export default function Layout() {
  const reduce = !!useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);
  const { scrolled, hidden } = useScrollEffects(reduce, progressRef);
  const { key } = useLocation();

  useEffect(() => {
    prefetchAllWhenIdle();
  }, []);

  // A soft light follows the pointer across cards (mouse only; the CSS hides it for reduced motion)
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('.card, .stack-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
      card.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, [reduce]);

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to main content
      </a>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      {/* The first page load has the key "default", so the curtain only plays when moving between pages */}
      {!reduce && key !== 'default' ? (
        <div className="curtain" key={key} aria-hidden="true">
          <i />
          <i />
        </div>
      ) : null}
      <div className="bg" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div id="announcer" className="sr" role="status" aria-live="polite" />
      <Header scrolled={scrolled} hidden={hidden} />
      <OfflineBanner />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary scope="page" resetKey={key}>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../lib/hooks';
import { prefetchRoute } from '../lib/routes';
import { NAV } from '../lib/site';
import { Icon } from './Icon';
import SocialLinks from './SocialLinks';
import { RESUME_URL } from '../lib/site';

const MOBILE_NAV_ICONS = ['home', 'user', 'sliders', 'folder', 'mail'] as const;

/** Floating header with a sliding highlight, hide-on-scroll-down and a theme toggle. */
export default function Header({ scrolled, hidden }: { scrolled: boolean; hidden: boolean }) {
  const { pathname } = useLocation();
  const activeTo = pathname.startsWith('/case-study') ? '/projects' : pathname;
  const navRef = useRef<HTMLElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const place = useCallback((el: HTMLElement | null | undefined) => {
    const ind = indRef.current;
    if (!ind) return;
    if (!el) {
      ind.style.opacity = '0';
      return;
    }
    ind.style.opacity = '1';
    ind.style.width = `${el.offsetWidth}px`;
    ind.style.transform = `translateX(${el.offsetLeft}px)`;
  }, []);
  const placeActive = useCallback(() => place(navRef.current?.querySelector<HTMLElement>('a[aria-current="page"]')), [place]);

  useLayoutEffect(() => {
    placeActive();
  }, [activeTo, placeActive]);
  useEffect(() => {
    window.addEventListener('resize', placeActive);
    void document.fonts?.ready.then(placeActive);
    return () => window.removeEventListener('resize', placeActive);
  }, [placeActive]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}${hidden ? ' hide' : ''}`}>
      <div className="pill">
        <Link className="brand" to="/" aria-label="Arunprakash S, home">
          <span className="mono-mark" aria-hidden="true">AP</span>
          <span className="nm">Arunprakash <b>S.</b></span>
        </Link>
        <nav className="site-nav" ref={navRef} aria-label="Primary" onPointerLeave={placeActive}>
          <span className="indicator" ref={indRef} aria-hidden="true" />
          {NAV.map((n) => (
            <Link
              key={n.to}
              className="link"
              to={n.to}
              aria-current={activeTo === n.to ? 'page' : undefined}
              onPointerEnter={(e) => {
                place(e.currentTarget);
                prefetchRoute(n.to);
              }}
              onFocus={(e) => {
                place(e.currentTarget);
                prefetchRoute(n.to);
              }}
              onBlur={placeActive}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          className={`mobile-menu-btn${menuOpen ? ' open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>
        <button className="round-btn" type="button" onClick={toggle} aria-label="Switch colour theme" aria-pressed={theme === 'dark'}>
          <Icon name="theme" />
        </button>
        <span className="mobile-profile-chip" aria-hidden="true">AP</span>
      </div>
      <button className={`mobile-menu-backdrop${menuOpen ? ' open' : ''}`} type="button" aria-label="Close navigation menu" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} />
      <aside id="mobile-primary-menu" className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-head">
          <strong>Arunprakash S.</strong>
          <button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}>×</button>
        </div>
        <nav aria-label="Mobile primary">
          {NAV.map((n, index) => (
            <Link
              key={n.to}
              to={n.to}
              aria-current={activeTo === n.to ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
              onPointerEnter={() => prefetchRoute(n.to)}
            >
              <Icon name={MOBILE_NAV_ICONS[index]} />
              <span>{n.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-bottom">
          <SocialLinks className="mobile-menu-socials" />
          <a className="mobile-menu-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            <Icon name="resume" />
            <span>View resume</span>
          </a>
        </div>
      </aside>
    </header>
  );
}

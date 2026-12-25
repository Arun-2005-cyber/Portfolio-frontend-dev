import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

export type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light',
  );
  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage can be blocked (private mode); the theme still applies for this visit */
    }
    setTheme(next);
  }, [theme]);
  return { theme, toggle };
}

export function useOnline(): boolean {
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));
  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);
  return online;
}

/** True only after `ms`, so spinners never flash for loads that finish quickly. */
export function useDelayedFlag(ms: number): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setOn(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return on;
}

export function useMediaQuery(query: string): boolean {
  const supported = typeof window !== 'undefined' && typeof window.matchMedia === 'function';
  const [matches, setMatches] = useState(() => (supported ? window.matchMedia(query).matches : false));
  useEffect(() => {
    if (!supported) return;
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query, supported]);
  return matches;
}

/** Scroll progress bar, header state and the CSS variables used by the background and hero effects. */
export function useScrollEffects(reduce: boolean, progressRef: RefObject<HTMLElement | null>) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    let ticking = false;
    let hidden = false;
    let scrolled = false;
    const frame = () => {
      ticking = false;
      const y = window.scrollY;
      const h = root.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      if (!reduce) {
        root.style.setProperty('--sy', `${y}px`);
        root.style.setProperty('--rot', `${(y * 0.06).toFixed(2)}deg`);
        root.style.setProperty('--hs', Math.min(1, y / 520).toFixed(3));
      }
      let nextHidden = hidden;
      if (!reduce) {
        if (y < 120) nextHidden = false;
        else if (y > last + 4 && !document.querySelector('.pill:focus-within')) nextHidden = true;
        else if (y < last - 4) nextHidden = false;
      }
      if (Math.abs(y - last) > 4) last = y;
      const nextScrolled = y > 24;
      if (nextHidden !== hidden || nextScrolled !== scrolled) {
        hidden = nextHidden;
        scrolled = nextScrolled;
        setState({ scrolled, hidden });
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    frame();
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduce, progressRef]);
  return state;
}

/** Cycles through the phrases once, then settles on the last one (no endless motion). */
export function useRotator(phrases: readonly string[], reduce: boolean) {
  const last = phrases.length - 1;
  const [index, setIndex] = useState(reduce ? last : 0);
  const [swap, setSwap] = useState(false);
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const timers: number[] = [];
    const iv = window.setInterval(() => {
      i += 1;
      setSwap(true);
      timers.push(
        window.setTimeout(() => {
          setIndex(i);
          setSwap(false);
        }, 250),
      );
      if (i >= last) window.clearInterval(iv);
    }, 2200);
    return () => {
      window.clearInterval(iv);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce, last]);
  return { text: phrases[index], swap };
}

export function useScrollSpy(ids: readonly string[]): string {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-25% 0px -65% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** Subtle 3D tilt that follows the pointer (fine pointers only, never with reduced motion). */
export function useTilt<T extends HTMLElement>(reduce: boolean, max = 5) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || typeof window.matchMedia !== 'function' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const m = r.width > 700 ? 2 : max;
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${(x * m * 2).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-y * m * 2).toFixed(2)}deg`);
    };
    const leave = () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [reduce, max]);
  return ref;
}

/** Sets the tab title, moves focus to the page heading and announces the change to screen readers. */
let firstPage = true;
export function usePageEffects(title: string, heading: RefObject<HTMLElement | null>) {
  useEffect(() => {
    document.title = title === 'Home' ? 'AP | Arunprakash S - Frontend Developer' : `AP | ${title} | Arunprakash S`;
    if (firstPage) {
      firstPage = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    heading.current?.focus({ preventScroll: true });
    const live = document.getElementById('announcer');
    if (live) live.textContent = `Navigated to ${title}`;
  }, [title, heading]);
}

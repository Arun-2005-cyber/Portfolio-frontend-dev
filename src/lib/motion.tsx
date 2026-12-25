import { Fragment, useRef, type ReactNode } from 'react';
import { LazyMotion, MotionConfig, domAnimation, m, steps, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { useMediaQuery } from './hooks';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
/** Fire once, when the element is ~8% inside the viewport. */
const VIEWPORT = { once: true, margin: '0px 0px -8% 0px' } as const;

/** Loads only the animation features we use (~15 kB instead of the full library). */
export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

type Box = { children: ReactNode; className?: string };

/** Card reveal: gentle spring from below or from the side. */
export function Reveal({ children, className, from = 'up', index = 0 }: Box & { from?: 'up' | 'left' | 'right'; index?: number }) {
  const reduce = useReducedMotion();
  const dx = from === 'left' ? -36 : from === 'right' ? 36 : 0;
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, scale: 0.97, x: dx, y: from === 'up' ? 36 : 0 }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={VIEWPORT}
      transition={{ type: 'spring', stiffness: 110, damping: 21, delay: Math.min(index, 4) * 0.08 }}
    >
      {children}
    </m.div>
  );
}

/** Scroll-triggered slide-in for text blocks and sections. */
export function SlideIn({ children, className, from = 'left', delay = 0 }: Box & { from?: 'left' | 'right'; delay?: number }) {
  const reduce = useReducedMotion();
  const compact = useMediaQuery('(max-width: 719px)');
  const d = compact ? 18 : 32;
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, x: from === 'left' ? -d : d }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.85, ease: EASE_OUT, delay }}
    >
      {children}
    </m.div>
  );
}

/** Clip-path reveal for images. */
export function ClipReveal({ children, className, delay = 0.12 }: Box & { delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={VIEWPORT}
      transition={{ duration: 0.95, ease: EASE_IN_OUT, delay }}
    >
      {children}
    </m.div>
  );
}

/** Scroll-linked movement. Disabled on small screens and with reduced motion. */
export function Parallax({ children, className, distance = 40, scale }: Box & { distance?: number; scale?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const compact = useMediaQuery('(max-width: 719px)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const still = reduce || compact;
  return (
    <m.div ref={ref} className={className} style={still ? { scale } : { y, scale }}>
      {children}
    </m.div>
  );
}

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.22 } } };
const chip: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } } };

/** Staggered reveal for chips, bullets and tags. */
export function Stagger({ children, className, as = 'div', label }: Box & { as?: 'div' | 'ul' | 'ol'; label?: string }) {
  const reduce = useReducedMotion();
  const Tag = as === 'div' ? m.div : as === 'ul' ? m.ul : m.ol;
  return (
    <Tag className={className} aria-label={label} variants={group} initial={reduce ? 'show' : 'hidden'} whileInView="show" viewport={VIEWPORT}>
      {children}
    </Tag>
  );
}

const ENTER = {
  /** Folds up from its bottom edge, like a page being raised. */
  flip: { from: { opacity: 0, rotateX: -65, y: 30, transformPerspective: 900 }, origin: '50% 100%' },
  /** Slides in at an angle, like a card dealt onto a table. */
  deal: { from: { opacity: 0, x: -120, y: 50, rotate: -14 }, origin: '50% 50%' },
  /** Swings into place from its top edge, like a photo on a pin. */
  swing: { from: { opacity: 0, rotate: 16, y: -30 }, origin: '50% 0%' },
} as const;

export function Enter({ children, className, kind, index = 0 }: Box & { kind: keyof typeof ENTER; index?: number }) {
  const reduce = useReducedMotion();
  const { from, origin } = ENTER[kind];
  return (
    <m.div
      className={className}
      style={{ transformOrigin: origin }}
      initial={reduce ? false : from}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0 }}
      viewport={VIEWPORT}
      transition={{ type: 'spring', stiffness: kind === 'swing' ? 70 : 95, damping: kind === 'swing' ? 7 : 15, delay: index * 0.1, opacity: { duration: 0.35, delay: index * 0.1 } }}
    >
      {children}
    </m.div>
  );
}

const rise: Variants = { hidden: { y: '115%', rotate: 7 }, show: { y: '0%', rotate: 0, transition: { duration: 0.85, ease: EASE_OUT } } };
const riseGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } } };

/** Words (or letters) rise out of a hidden line one after another. */
export function RiseText({ text, by = 'word', className }: { text: string; by?: 'word' | 'letter'; className?: string }) {
  const reduce = useReducedMotion();
  const parts = by === 'word' ? text.split(' ') : Array.from(text);
  return (
    <m.span className={className} variants={riseGroup} initial={reduce ? 'show' : 'hidden'} whileInView="show" viewport={VIEWPORT}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i && by === 'word' ? ' ' : null}
          <span className="rise">
            <m.span className="rise-in" variants={rise}>{part === ' ' ? '\u00a0' : part}</m.span>
          </span>
        </Fragment>
      ))}
    </m.span>
  );
}

const ink: Variants = { hidden: { opacity: 0.18 }, show: { opacity: 1, transition: { duration: 0.5, ease: EASE_OUT } } };
const inkGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.022, delayChildren: 0.25 } } };

/** Paragraph whose words darken one after another when it scrolls into view. */
export function InkText({ children, className }: { children: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <m.p className={className} variants={inkGroup} initial={reduce ? 'show' : 'hidden'} whileInView="show" viewport={VIEWPORT}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i ? ' ' : null}
          <m.span variants={ink}>{word}</m.span>
        </Fragment>
      ))}
    </m.p>
  );
}

/** Thin divider that draws itself from left to right. */
export function DrawLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <m.span
      className={className}
      aria-hidden="true"
      style={{ originX: 0 }}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE_IN_OUT, delay: 0.15 }}
    />
  );
}

export function StaggerItem({ children, className, as = 'div' }: Box & { as?: 'div' | 'li' | 'span' }) {
  const Tag = as === 'div' ? m.div : as === 'li' ? m.li : m.span;
  return (
    <Tag className={className} variants={chip}>
      {children}
    </Tag>
  );
}

/** Uncovers a short label in steps, as if it were being typed. */
export function TypeIn({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={VIEWPORT}
      transition={{ duration: 1.3, ease: steps(40) }}
    >
      {children}
    </m.div>
  );
}

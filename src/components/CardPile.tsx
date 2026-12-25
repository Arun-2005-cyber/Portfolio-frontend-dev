import { Children, isValidElement, useEffect, useRef, type CSSProperties, type FocusEvent, type ReactNode } from 'react';
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

/** Where the first card pins, clear of the floating header; matches `--pile-top` in app.css. */
const TOP = 92;

function PileItem({ children, index, total, progress }: { children: ReactNode; index: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  // A card starts to shrink once it is pinned, and ends smaller the more cards land on top of it.
  const scale = useTransform(progress, (p) => {
    const start = index / total;
    const end = (total - 1) / total;
    if (end <= start) return 1;
    const t = Math.min(1, Math.max(0, (p - start) / (end - start)));
    return 1 - t * (total - 1 - index) * 0.035;
  });
  return (
    <div className="pile-item" style={{ '--i': index } as CSSProperties}>
      <m.div className="pile-scale" style={reduce ? undefined : { scale }}>
        {children}
      </m.div>
    </div>
  );
}

/** Cards that pin near the top while scrolling, so each one slides over the last. A plain list with reduced motion. */
export default function CardPile({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const cards = Children.toArray(children);
  const total = cards.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${TOP}px`, `end ${TOP}px`] });

  // Give every card the height of the tallest, so none shows underneath the one covering it.
  useEffect(() => {
    const pile = ref.current;
    if (!pile) return;
    let width = -1;
    const measure = () => {
      pile.style.removeProperty('--pile-h');
      const tallest = Math.max(0, ...Array.from(pile.children, (el) => (el as HTMLElement).offsetHeight));
      if (tallest) pile.style.setProperty('--pile-h', `${tallest}px`);
    };
    const observer = new ResizeObserver(() => {
      if (pile.clientWidth === width) return;
      width = pile.clientWidth;
      measure();
    });
    measure();
    observer.observe(pile);
    let live = true;
    void document.fonts?.ready.then(() => live && measure());
    return () => {
      live = false;
      observer.disconnect();
    };
  }, [total]);

  // Tabbing to a link in a covered card scrolls back to that card, so focus is never hidden.
  const uncover = (e: FocusEvent<HTMLDivElement>) => {
    const pile = ref.current;
    const items = pile ? Array.from(pile.children) as HTMLElement[] : [];
    const index = items.findIndex((el) => el.contains(e.target));
    if (!pile || index < 0 || !e.target.matches(':focus-visible')) return;
    const style = getComputedStyle(items[index]);
    if (style.position !== 'sticky') return;
    const step = items[index].offsetHeight + (parseFloat(getComputedStyle(pile).rowGap) || 0);
    const y = window.scrollY + pile.getBoundingClientRect().top + index * step - (parseFloat(style.top) || 0);
    window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="pile" ref={ref} onFocus={uncover}>
      {cards.map((card, i) => (
        <PileItem key={isValidElement(card) ? card.key : i} index={i} total={total} progress={scrollYProgress}>
          {card}
        </PileItem>
      ))}
    </div>
  );
}

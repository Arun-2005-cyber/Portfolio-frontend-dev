import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
  on: boolean;
  position: number; // 0-100
  onPosition: (v: number) => void;
  winH: number;
  className?: string;
  children: ReactNode;
};

/** Dims everything outside a band that follows the pointer or a slider. */
export function MaskWrap({ on, position, onPosition, winH, className = '', children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setHeight(el.clientHeight);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const w = Math.min(winH, height);
  const y = Math.max(0, Math.min(height - w, (position / 100) * (height - w)));

  return (
    <div
      ref={ref}
      className={`mask-wrap ${on ? 'mask-on' : ''} ${className}`.trim()}
      onPointerMove={(e) => {
        if (!on || e.pointerType === 'touch' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientY - r.top - w / 2) / Math.max(1, r.height - w)));
        onPosition(Math.round(ratio * 100));
      }}
    >
      {children}
      <div className="mk mk-top" style={{ height: y }} aria-hidden="true" />
      <div className="mk mk-win" style={{ top: y, height: w }} aria-hidden="true" />
      <div className="mk mk-bot" style={{ top: y + w }} aria-hidden="true" />
    </div>
  );
}

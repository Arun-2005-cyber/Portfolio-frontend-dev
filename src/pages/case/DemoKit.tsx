import type { CSSProperties, ReactNode } from 'react';

/** Segmented toggle buttons used by the feature demos. */
export function Seg<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode }[] }) {
  return (
    <div className="ctl" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Pane({ label, className = '', style, children }: { label: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`pane ${className}`.trim()} style={style}>
      <p className="pane-lab">{label}</p>
      {children}
    </div>
  );
}

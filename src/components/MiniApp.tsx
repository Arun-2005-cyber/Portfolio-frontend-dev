import type { CSSProperties } from 'react';
import { Icon } from './Icon';

const lines: { w?: string; h?: boolean }[] = [
  { h: true }, { w: '92%' }, {}, { w: '80%' }, {}, { w: '94%' }, { w: '68%' }, {}, { w: '86%' }, { w: '60%' },
];

function Seg({ items, on }: { items: string[]; on: number }) {
  return (
    <div className="ap-seg">
      {items.map((t, i) => (
        <span key={t} className={i === on ? 'on' : undefined}>
          {t}
        </span>
      ))}
    </div>
  );
}

/** Illustrative React reader app with its accessibility settings panel (decorative). */
export default function MiniApp() {
  return (
    <div className="mini-app">
      <div className="mini-doc">
        <div className="mini-bar">
          <i />
          <i />
          <i />
          <span>Reader.tsx</span>
        </div>
        <div className="mini-article">
          {lines.map((l, i) => (
            <span key={i} className={`ln${l.h ? ' h' : ''}`} style={l.w ? ({ '--w': l.w } as CSSProperties) : undefined} />
          ))}
          <div className="mini-mask" />
        </div>
      </div>
      <div className="a11y-panel">
        <div className="ap-title">
          <Icon name="sliders" /> Accessibility
        </div>
        <div><span className="ap-lab">Text Size</span><Seg items={['A', 'A+', 'A++', 'A+++']} on={1} /></div>
        <div><span className="ap-lab">Line Height</span><Seg items={['Small', 'Medium', 'Large']} on={0} /></div>
        <div><span className="ap-lab">Appearance</span><Seg items={['Light', 'Dark']} on={0} /></div>
        <div><span className="ap-lab">Color</span><Seg items={['Normal', 'Invert', 'Grayscale']} on={0} /></div>
        <div className="ap-inline"><span className="ap-lab">Reading Mask</span><span className="ap-toggle"><i />ON</span></div>
        <div className="ap-inline"><span className="ap-lab">Screen Reader</span><span className="ap-badge">Supported</span></div>
      </div>
    </div>
  );
}

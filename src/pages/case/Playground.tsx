import { useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { LINE_HEIGHT, LINE_OPTIONS, TEXT_OPTIONS, TEXT_SCALE, TEXT_WORD, type LineHeight, type TextSize } from './options';
import { MaskWrap } from './ReadingMask';

type Prefs = { size: TextSize; lh: LineHeight; theme: 'light' | 'dark'; color: 'normal' | 'invert' | 'grayscale'; mask: 'on' | 'off'; pos: number };
const DEFAULTS: Prefs = { size: 'a', lh: 'small', theme: 'light', color: 'normal', mask: 'off', pos: 30 };

function RadioGroup<T extends string>({ legend, name, value, onChange, options }: { legend: string; name: string; value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode }[] }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="rctl">
        {options.map((o) => (
          <label key={o.value}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span className="t">{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** The main interactive demo: every control really changes the sample article. */
export default function Playground() {
  const [p, setP] = useState<Prefs>(DEFAULTS);
  const set = <K extends keyof Prefs>(k: K) => (v: Prefs[K]) => setP((s) => ({ ...s, [k]: v }));
  const maskOn = p.mask === 'on';
  const summary = `Text size ${TEXT_WORD[p.size]}, line height ${p.lh}, ${p.theme} appearance, ${p.color} colour, reading mask ${p.mask}.`;
  const stageStyle = { '--pg-scale': TEXT_SCALE[p.size], '--pg-lh': LINE_HEIGHT[p.lh] } as CSSProperties;

  return (
    <div className="pg">
      <Card as="form" className="pg-controls" aria-label="Accessibility playground controls" onSubmit={(e) => e.preventDefault()}>
        <RadioGroup legend="Text size" name="pg-size" value={p.size} onChange={set('size')} options={TEXT_OPTIONS} />
        <RadioGroup legend="Line height" name="pg-lh" value={p.lh} onChange={set('lh')} options={LINE_OPTIONS} />
        <RadioGroup legend="Appearance" name="pg-theme" value={p.theme} onChange={set('theme')} options={[
          { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' },
        ]} />
        <RadioGroup legend="Color" name="pg-color" value={p.color} onChange={set('color')} options={[
          { value: 'normal', label: 'Normal' }, { value: 'invert', label: 'Invert' }, { value: 'grayscale', label: 'Grayscale' },
        ]} />
        <RadioGroup legend="Reading mask" name="pg-mask" value={p.mask} onChange={set('mask')} options={[
          { value: 'on', label: 'ON' }, { value: 'off', label: 'OFF' },
        ]} />
        <label className="slider-row">
          Reading area position
          <input type="range" min={0} max={100} value={p.pos} disabled={!maskOn} onChange={(e) => set('pos')(Number(e.target.value))} />
        </label>
        <Button type="button" variant="light" className="btn-ghost" onClick={() => setP(DEFAULTS)}>
          Reset all
        </Button>
        <p className="status" role="status">{summary}</p>
      </Card>

      <MaskWrap on={maskOn} position={p.pos} onPosition={set('pos')} winH={96} className="pg-wrap">
        <div className="pg-stage" style={stageStyle} data-pg-theme={p.theme} data-pg-color={p.color}>
          <p className="pg-kicker">Reader demo</p>
          <h3>Why reading settings matter</h3>
          <p>People read in different ways. A comfortable text size, enough space between lines and a calm colour scheme can make the same article far easier to read.</p>
          <p>Try changing the settings next to this article. Everything responds immediately, and every control works with the keyboard.</p>
          <img className="pg-image" src="/invertcolor_img.jpg" alt="Sample image for testing the playground color modes" />
          <div className="pg-badges">
            <span className="u-badge ok">&#10003; Saved</span>
            <span className="u-badge warn">! Needs review</span>
            <span className="u-badge bad">&#10005; Failed</span>
          </div>
          <p>The status badges above use an icon and a word as well as colour, so their meaning survives grayscale.</p>
          <p><Link to="#" onClick={(e) => e.preventDefault()}>A sample link</Link> and <span className="pg-btn">a sample button</span> show how interactive text looks in each mode.</p>
          <p>The reading mask dims everything outside a small band, so the lines you are reading stay prominent while the rest of the page fades back.</p>
        </div>
      </MaskWrap>
    </div>
  );
}

import { useRef, useState } from 'react';
import { EcomArt } from '../../components/Art';
import { Pane, Seg } from './DemoKit';

const ALT = 'Shopping dashboard with a sales bar chart and a checkout total of $90';

/** Same picture with and without a text alternative, loaded or missing. */
export function ImageDescriptionDemo() {
  const [img, setImg] = useState<'shown' | 'missing'>('shown');
  const shown = img === 'shown';
  return (
    <>
      <Seg label="Image description demo" value={img} onChange={setImg} options={[{ value: 'shown', label: 'Image loaded' }, { value: 'missing', label: 'Image missing' }]} />
      <div className="cmp-two">
        <Pane label="Before: no description">
          <div className="img-demo" aria-hidden="true">{shown ? <EcomArt /> : <span className="img-missing">IMG_2041.png</span>}</div>
          <p className="sr-label">Announced as</p>
          <span className="ann">&quot;IMG_2041.png, image&quot;</span>
        </Pane>
        <Pane label="After: described">
          <div className="img-demo">{shown ? <EcomArt label={ALT} /> : <span className="img-missing">{ALT}</span>}</div>
          <p className="sr-label">Announced as</p>
          <span className="ann">&quot;{ALT}, image&quot;</span>
        </Pane>
      </div>
    </>
  );
}

const NAV = ['Home', 'Accounts', 'Payments', 'Support'];

/** A tiny page whose skip link really moves focus past the menu. */
export function SkipLinkDemo() {
  const [skip, setSkip] = useState<'on' | 'off'>('on');
  const [msg, setMsg] = useState('');
  const content = useRef<HTMLDivElement>(null);
  const on = skip === 'on';
  return (
    <>
      <Seg label="Skip link demo" value={skip} onChange={(v) => { setSkip(v); setMsg(''); }} options={[{ value: 'on', label: 'With skip link' }, { value: 'off', label: 'Without' }]} />
      <div className="skip-demo">
        {on ? (
          <button type="button" className="skip-demo-link" onClick={() => { content.current?.focus({ preventScroll: true }); setMsg('Focus moved to the main content.'); }}>
            Skip to main content
          </button>
        ) : null}
        <div className="mini-nav" role="group" aria-label="Sample menu">
          {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={(e) => e.preventDefault()}>{n}</a>)}
        </div>
        <div className="skip-demo-main" ref={content} tabIndex={-1} role="group" aria-label="Sample main content">
          <b>Main content</b>
          <p>This is what the reader came for.</p>
        </div>
      </div>
      <p className="skip-demo-count">Tab stops before the content: <b>{on ? '1' : NAV.length}</b></p>
      <p className="notice" role="status">{msg}</p>
    </>
  );
}

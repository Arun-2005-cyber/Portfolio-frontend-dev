import { useState, type CSSProperties, type ReactNode } from 'react';
import { Card } from 'react-bootstrap';
import { Reveal } from '../../lib/motion';
import { ImageDescriptionDemo, SkipLinkDemo } from './ContentDemos';
import { Pane, Seg } from './DemoKit';
import { LINE_HEIGHT, LINE_OPTIONS, TEXT_OPTIONS, TEXT_SCALE, type LineHeight, type TextSize } from './options';
import { MaskWrap } from './ReadingMask';

const vars = (o: Record<string, string | number>) => o as CSSProperties;

function Inbox({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`mini-ui${dark ? ' dark' : ''}`}>
      <div className="u-head">Inbox</div>
      <div className="u-item"><b>Design review</b><span>10:00</span></div>
      <div className="u-item"><b>Release notes</b><span>Draft</span></div>
      <span className="u-btn">New message</span>
      <img className="u-image" src="/invertcolor_img.jpg" alt="sample image" />
    </div>
  );
}

function Payments() {
  return (
    <div className="mini-ui">
      <div className="u-head">Payments</div>
      <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
        <span className="u-badge ok">&#10003; Paid</span>
        <span className="u-badge bad">&#10005; Overdue</span>
        <span className="u-badge warn">! Pending</span>
      </div>
    </div>
  );
}

type FeatureProps = { num: string; title: string; intro: ReactNode; why?: ReactNode; wcag?: string; code: string; note?: ReactNode; demo: ReactNode; wide?: boolean };

function Feature({ num, title, intro, why, wcag, code, note, demo, wide }: FeatureProps) {
  return (
    <Reveal>
      <Card as="article" className={`feat${wide ? ' wide' : ''}`}>
        <div className="feat-body">
          <p className="feat-num">{num}</p>
          <h3>{title}</h3>
          <p>{intro}</p>
          {why ? <p><b>{why}</b></p> : null}
          {wcag ? <span className="wchip">{wcag}</span> : null}
          <pre className="snip"><code>{code}</code></pre>
          {note ? <p className="note">{note}</p> : null}
        </div>
        <div className="feat-demo">{demo}</div>
      </Card>
    </Reveal>
  );
}

export default function FeatureDemos() {
  const [size, setSize] = useState<TextSize>('a1');
  const [lh, setLh] = useState<LineHeight>('medium');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [invert, setInvert] = useState<'normal' | 'invert'>('normal');
  const [gray, setGray] = useState<'normal' | 'gray'>('normal');
  const [maskOn, setMaskOn] = useState(true);
  const [pos, setPos] = useState(35);

  return (
    <div className="feats">
      <Feature
        num="Feature 1"
        title="Text size adjustment"
        intro="Readers choose the size that suits them, from the default (A) up through A+, A++ and A+++, right inside the UI."
        why="Why it helps: comfortable reading size differs from person to person, and an in-page control makes the change immediate."
        wcag="Relates to WCAG 1.4.4 Resize Text"
        code={`const SCALE = { 'A': 1, 'A+': 1.2, 'A++': 1.4, 'A+++': 1.6 } as const;

function setTextSize(size: keyof typeof SCALE) {
  document.documentElement.style
    .setProperty('--text-scale', String(SCALE[size]));
}
/* CSS */ body { font-size: calc(1rem * var(--text-scale, 1)); }`}
        note={<><b>Not a compliance shortcut.</b> A text-size control helps readers, but it does not make a page WCAG compliant on its own. Zoom, reflow and layout still need testing.</>}
        demo={
          <>
            <Seg label="Text size demo" value={size} onChange={setSize} options={TEXT_OPTIONS} />
            <div className="cmp-two">
              <Pane label="Before: fixed"><p className="sample">Reading shouldn&rsquo;t require squinting. Readers pick the size that suits them.</p></Pane>
              <Pane label="After: adjustable" style={vars({ '--demo-fs': `${TEXT_SCALE[size]}rem` })}><p className="sample">Reading shouldn&rsquo;t require squinting. Readers pick the size that suits them.</p></Pane>
            </div>
          </>
        }
      />
      <Feature
        num="Feature 2"
        title="Line height adjustment"
        intro="Readers pick small, medium or large spacing between lines. Three clear choices are quicker to use than a slider."
        why="Why it helps: tightly packed lines can be hard to track. More space gives each line room."
        wcag="Related to WCAG 1.4.12 Text Spacing"
        code={`const LINE = { small: 1.5, medium: 1.8, large: 2.15 } as const;

root.style.setProperty('--line-height', String(LINE[lineHeight]));
/* CSS */ p { line-height: var(--line-height, 1.5); }`}
        note="1.4.12 is about content still working when users apply their own spacing. A built-in control is one way to support that, and containers must grow with their text."
        demo={
          <>
            <Seg label="Line height demo" value={lh} onChange={setLh} options={LINE_OPTIONS} />
            <div className="cmp-two">
              <Pane label="Before: tight" style={vars({ '--demo-lh': 1.25 })}><p className="sample">Lines that sit close together make it easy to lose your place when moving from one line to the next.</p></Pane>
              <Pane label="After: adjustable" style={vars({ '--demo-lh': LINE_HEIGHT[lh] })}><p className="sample">Lines that sit close together make it easy to lose your place when moving from one line to the next.</p></Pane>
            </div>
          </>
        }
      />
      <Feature
        num="Feature 3"
        title="Dark mode"
        intro="An alternative visual presentation of the same UI, switched with one control."
        why="Why it helps: some readers prefer a darker screen, especially in low light."
        wcag="Relates to WCAG 1.4.3 Contrast (Minimum)"
        code={`:root { --bg: #ffffff; --text: #1d1a17; }
[data-theme='dark'] { --bg: #171310; --text: #f1eae2; }

root.dataset.theme = theme; // 'light' | 'dark'`}
        note={<><b>Dark is not automatically accessible.</b> Text, borders and focus indicators still need enough contrast in both modes.</>}
        demo={
          <>
            <Seg label="Appearance demo" value={theme} onChange={setTheme} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
            <div className="cmp-two">
              <Pane label="Light"><Inbox /></Pane>
              <Pane label="Switchable"><Inbox dark={theme === 'dark'} /></Pane>
            </div>
          </>
        }
      />
      <Feature
        num="Feature 4"
        title="Invert colours"
        intro="Reverses the colours of the interface, giving readers another way to view the same content."
        why="How it works: a CSS filter on the root. Images and video are inverted back so photos still look natural."
        code={`html[data-color='invert'] {
  filter: invert(1) hue-rotate(180deg);
}
html[data-color='invert'] img,
html[data-color='invert'] video {
  filter: invert(1) hue-rotate(180deg);
}`}
        note="It changes how colours are presented. As with any mode, contrast still has to be checked rather than assumed."
        demo={
          <>
            <Seg label="Invert demo" value={invert} onChange={setInvert} options={[{ value: 'normal', label: 'Normal' }, { value: 'invert', label: 'Invert' }]} />
            <div className="cmp-two">
              <Pane label="Normal colours"><Inbox /></Pane>
              <Pane label="Switchable" className={invert === 'invert' ? 'inv' : ''}><Inbox /></Pane>
            </div>
          </>
        }
      />
      <Feature
        num="Feature 5"
        title="Grayscale"
        intro="An optional visual presentation that removes colour from the interface."
        why="Useful side effect: it makes colour-only cues easy to spot. The status badges here use a word and an icon as well as colour, so they still read in grayscale."
        wcag="Related to WCAG 1.4.1 Use of Color"
        code={`html[data-color='grayscale'] {
  filter: grayscale(1);
}`}
        note="Presented as a viewing option, not as a fix for any specific condition."
        demo={
          <>
            <Seg label="Grayscale demo" value={gray} onChange={setGray} options={[{ value: 'normal', label: 'Normal' }, { value: 'gray', label: 'Grayscale' }]} />
            <div className="cmp-two">
              <Pane label="Normal"><Payments /></Pane>
              <Pane label="Switchable" className={gray === 'gray' ? 'gray' : ''}><Payments /></Pane>
            </div>
          </>
        }
      />
      <Feature
        wide
        num="Feature 6 · Reading mask"
        title="Focus on a smaller area of text"
        intro="The reading mask dims the content around a highlighted band, so the lines being read stay prominent and the surrounding content is visually subdued."
        why="Why it helps: it is intended to reduce surrounding visual distraction and help readers concentrate on a few lines at a time."
        code={`// Dim everything outside a band that follows the pointer
const top = clamp(y - bandHeight / 2, 0, height - bandHeight);
maskTop.style.height = \`\${top}px\`;
maskBottom.style.top = \`\${top + bandHeight}px\`;`}
        demo={
          <div className="tri">
            <Pane label="Before: everything competes">
              <p className="sample" style={{ fontSize: '.9rem' }}>Long paragraphs are tiring when every line competes for attention. Without help, the eye has to keep finding its place in a wall of text.</p>
            </Pane>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '.8rem' }}>
                <Seg label="Reading mask demo" value={maskOn ? 'on' : 'off'} onChange={(v) => setMaskOn(v === 'on')} options={[{ value: 'on', label: 'ON' }, { value: 'off', label: 'OFF' }]} />
                <label className="slider-row" style={{ flex: 1, minWidth: 200 }}>
                  Reading area
                  <input type="range" min={0} max={100} value={pos} disabled={!maskOn} aria-label="Move reading area up or down" onChange={(e) => setPos(Number(e.target.value))} />
                </label>
              </div>
              <MaskWrap on={maskOn} position={pos} onPosition={setPos} winH={84}>
                <div className="mask-content">
                  <p>Long paragraphs are tiring when every line competes for attention. A reading mask dims the area around the lines you are reading.</p>
                  <p>Your eyes stay in one place while the rest of the text fades back, and the highlighted band moves with you.</p>
                  <p>Move your pointer over this block or drag the slider to slide the reading area up and down the text.</p>
                  <p>When the mask is off, nothing is dimmed and the text looks exactly as it did before.</p>
                </div>
              </MaskWrap>
            </div>
          </div>
        }
      />
      <Feature
        num="Feature 7"
        title="Image descriptions"
        intro="Images that carry meaning have a short text alternative that says what the image shows."
        why="Why it helps: people using a screen reader, or anyone whose image fails to load, still get the information."
        wcag="Relates to WCAG 1.1.1 Non-text Content"
        code={`// Meaningful image: describe what it shows
<img src={chart} alt="Shopping dashboard with a
  sales bar chart and a checkout total of $90" />

// Decorative image: empty alt, so it is skipped
<img src={pattern} alt="" />`}
        note={<><b>Describe the purpose, not the file.</b> Skip phrases like &ldquo;image of&rdquo;, and leave decorative images empty rather than describing them.</>}
        demo={<ImageDescriptionDemo />}
      />
      <Feature
        num="Feature 8"
        title="Skip to main content"
        intro="The first link on the page jumps past the header and menu, straight to the content."
        why="Why it helps: keyboard users do not have to Tab through the same menu on every page."
        wcag="Relates to WCAG 2.4.1 Bypass Blocks"
        code={`<a className="skip-link" href="#main">
  Skip to main content
</a>
<Header />
<main id="main" tabIndex={-1}>...</main>

/* CSS: hidden until it receives focus */
.skip-link { position: absolute; top: -4rem; }
.skip-link:focus { top: .75rem; }`}
        note="This portfolio has one too. Reload the page and press Tab once to see it."
        demo={<SkipLinkDemo />}
      />
    </div>
  );
}

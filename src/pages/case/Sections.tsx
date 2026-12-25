import { Card, Col, Row } from 'react-bootstrap';
import { Icon } from '../../components/Icon';
import { Reveal, Stagger, StaggerItem } from '../../lib/motion';

export function ProblemSection() {
  return (
    <div className="prose">
      <p>Many interfaces show content in exactly one way: one text size, one spacing, one colour scheme, and controls that quietly assume a mouse. People read and navigate differently. Some need larger text or looser spacing, some find bright screens tiring, and some move through a page entirely with a keyboard or a screen reader.</p>
      <p>The goal of this project was a React UI where users can adjust how content is presented, and where the controls and content stay usable with a keyboard and assistive technology.</p>
    </div>
  );
}

const REQS = [
  ['Adjustable text size', 'Four steps, A to A+++, available from inside the UI.'],
  ['Adjustable line height', 'Small, medium or large spacing between lines for comfortable reading.'],
  ['Alternative visual modes', 'Light and dark appearance, plus invert and grayscale colour options.'],
  ['Reading assistance', 'A reading mask that keeps attention on a smaller area of content.'],
  ['Image descriptions', 'Meaningful images have a text alternative. Decorative ones are skipped.'],
  ['Skip to main content', 'A first link that jumps past the header and menu.'],
  ['Keyboard operable', 'Every control reachable and usable, including the settings panel itself.'],
  ['Screen-reader friendly', 'Meaningful structure, names, roles and states for assistive technology.'],
  ['Layout that survives the settings', 'Larger text and extra spacing should not clip content or break the existing UI.'],
] as const;

export function RequirementsSection() {
  return (
    <Row xs={1} md={2} className="g-3 mt-1">
      {REQS.map(([t, d], i) => (
        <Col key={t} md={i === REQS.length - 1 ? 12 : 6}>
          <Reveal className="h-100" index={i % 2}>
            <Card className="req h-100">
              <b className="n">{i + 1}</b>
              <div><h3>{t}</h3><p>{d}</p></div>
            </Card>
          </Reveal>
        </Col>
      ))}
    </Row>
  );
}

const PREFS = `type Prefs = {
  textSize: 'A' | 'A+' | 'A++' | 'A+++';
  lineHeight: 'small' | 'medium' | 'large';
  theme: 'light' | 'dark';
  color: 'normal' | 'invert' | 'grayscale';
  readingMask: boolean;
};

function applyPrefs(p: Prefs) {
  const root = document.documentElement;
  root.style.setProperty('--text-scale', String(TEXT[p.textSize]));
  root.style.setProperty('--line-height', String(LINE[p.lineHeight]));
  root.dataset.theme = p.theme;
  root.dataset.color = p.color;
}

// The settings panel is a real form control
<fieldset>
  <legend>Text size</legend>
  <label>
    <input type="radio" name="size"
      checked={prefs.textSize === 'A+'}
      onChange={() => update({ textSize: 'A+' })} />
    A+
  </label>
</fieldset>`;

export function ApproachSection() {
  return (
    <>
      <div className="prose"><p>The settings live in a single typed object. Applying them to the root element means every component inherits the result without passing props down. A simplified version looks like this.</p></div>
      <div className="two-col">
        <ol className="steps">
          <li><b>Typed preferences.</b> One <code>Prefs</code> type covers size, spacing, theme, colour mode and mask.</li>
          <li><b>CSS variables and data attributes.</b> Text size and line height become custom properties; theme and colour mode become <code>data-</code> attributes on <code>&lt;html&gt;</code>.</li>
          <li><b>Native controls for the panel.</b> Radio groups and buttons, so keyboard and screen-reader behaviour comes from HTML.</li>
          <li><b>Relative units.</b> <code>rem</code>, wrapping flex rows and flexible grids let layouts grow with larger text.</li>
          <li><b>Respect user motion settings</b> for transitions.</li>
        </ol>
        <pre className="snip" style={{ marginTop: 0 }}><code>{PREFS}</code></pre>
      </div>
    </>
  );
}

export function BeforeAfterSection() {
  const x = (n: 'x' | 'check') => <Icon name={n} />;
  const before = ['Fixed text presentation', 'Limited visual customization', 'Images without descriptions', 'No way to skip the menu', 'Less reading flexibility', 'Keyboard issues', 'Screen-reader issues'];
  const after = ['Adjustable text size', 'Adjustable line height', 'Multiple visual modes', 'Reading mask', 'Image descriptions', 'Skip to main content', 'Improved keyboard navigation', 'Improved screen-reader support'];
  return (
    <Row xs={1} md={2} className="g-3 ba mt-1">
      <Col>
        <Reveal className="h-100">
          <Card className="before h-100">
            <h3>Before <span className="tagx">FIXED UI</span></h3>
            <div className="mini-ui" style={{ gap: '.4rem' }} aria-hidden="true">
              <div className="u-head" style={{ fontSize: '.78rem' }}>Reader</div>
              <div style={{ fontSize: '.72rem', lineHeight: 1.2, color: 'var(--u-mut)' }}>Small, fixed text with tight line spacing and no way to change how it is presented.</div>
              <span className="u-btn mock-focus" style={{ fontSize: '.72rem' }}>Save</span>
            </div>
            <p className="mock-cap">Illustrative mockup, not a screenshot.</p>
            <ul>{before.map((t) => <li key={t}>{x('x')} {t}</li>)}</ul>
          </Card>
        </Reveal>
      </Col>
      <Col>
        <Reveal className="h-100" index={1}>
          <Card className="after h-100">
            <h3>After <span className="tagx good">ADJUSTABLE UI</span></h3>
            <div className="mini-ui" style={{ gap: '.5rem' }} aria-hidden="true">
              <div className="u-head">Reader</div>
              <div style={{ fontSize: '1rem', lineHeight: 1.8 }}>Comfortable text with medium spacing, adjustable to the reader.</div>
              <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}><span className="u-badge ok">A+</span><span className="u-badge ok">Medium</span><span className="u-badge ok">Mask ON</span></div>
              <span className="u-btn" style={{ outline: '3px solid var(--u-accent)', outlineOffset: 2 }}>Save</span>
            </div>
            <p className="mock-cap">Illustrative mockup, not a screenshot.</p>
            <ul>{after.map((t) => <li key={t}>{x('check')} {t}</li>)}</ul>
          </Card>
        </Reveal>
      </Col>
    </Row>
  );
}

const TESTS = [
  ['Keyboard testing', 'a logical Tab order, no traps, every action reachable, Esc closing overlays.'],
  ['Screen-reader testing', 'sensible headings, names, roles and states. Can be validated with a screen reader such as NVDA or VoiceOver.'],
  ['Focus testing', 'a visible focus indicator in every mode, and focus returning after dialogs and menus.'],
  ['Contrast testing', 'readable colour pairs in each mode, including borders and focus rings. Can be checked with browser DevTools or a contrast checker.'],
  ['Responsive testing', 'layouts that hold at narrow widths, at browser zoom and at the largest text size.'],
  ['Automated checks', 'missing labels and obvious markup issues. Can be run with a tool such as axe. These catch only part of the problems.'],
] as const;

export function TestingSection() {
  return (
    <>
      <div className="prose"><p>Accessibility is easiest to keep when it is checked in small loops while building. These are the checks I use and what each one looks for. No audit scores are reported on this page.</p></div>
      <Row xs={1} md={2} lg={3} className="g-3 test-grid mt-1">
        {TESTS.map(([t, d], i) => (
          <Col key={t}>
            <Reveal className="h-100" index={i % 3}>
              <Card className="h-100"><h3>{t}</h3><p><b>Looks for:</b> {d}</p></Card>
            </Reveal>
          </Col>
        ))}
      </Row>
      <Stagger className="loop" label="Testing workflow">
        {['Implement', 'Test', 'Identify issue', 'Fix', 'Retest'].flatMap((n, i, a) => [
          <StaggerItem as="span" className="node" key={n}>{n}</StaggerItem>,
          i < a.length - 1 ? <StaggerItem as="span" className="arrow" key={`a${i}`}><span aria-hidden="true">&rarr;</span></StaggerItem> : <StaggerItem as="span" className="back-arrow" key="rep"><span aria-hidden="true">&#8634; repeat</span></StaggerItem>,
        ])}
      </Stagger>
    </>
  );
}

const CHALLENGES = [
  ['Managing several preferences', 'Five independent settings can combine in many ways. A single typed object applied at the root keeps them predictable.'],
  ['Larger text and responsive layout', 'Bigger text can overflow fixed sizes. Relative units and wrapping layouts give content room to grow.'],
  ['Readable contrast in every mode', 'Each mode needs its own colour pairs. A darker background is not enough on its own.'],
  ['Custom controls and keyboard access', 'Native inputs and buttons first, so keyboard behaviour comes built in, with extra handling only where a pattern needs it.'],
  ['Focus management', 'Overlays and menus must hand focus back, and the focus indicator has to stay visible in light, dark and inverted modes.'],
  ['Not breaking the existing UI', 'Filters and tokens are applied at the root, so existing components pick them up without custom handling.'],
] as const;

export function ChallengesSection() {
  return (
    <div className="chal">
      {CHALLENGES.map(([t, d], i) => (
        <Reveal key={t} index={i % 2}>
          <Card><h3>{t}</h3><p>{d}</p></Card>
        </Reveal>
      ))}
    </div>
  );
}

const RESULTS = [
  ['Text presentation', 'User-controlled'],
  ['Visual modes', 'Multiple options'],
  ['Reading assistance', 'Reading mask'],
  ['Keyboard access', 'Improved navigation'],
  ['Screen reader', 'Improved semantic support'],
] as const;

export function ResultsSection() {
  return (
    <>
      <Row xs={1} sm={2} md={3} xl={5} className="g-3 res-grid mt-1">
        {RESULTS.map(([s, b], i) => (
          <Col key={s}>
            <Reveal className="h-100" index={i % 3}>
              <Card className="h-100"><small>{s}</small><b>{b}</b></Card>
            </Reveal>
          </Col>
        ))}
      </Row>
      <p className="note">These are qualitative improvements. No audit scores, percentages or user statistics are claimed.</p>
    </>
  );
}

const LEARNED = [
  'Accessibility is easier when it is considered during UI development, not added afterwards.',
  'Semantic HTML is often better than adding unnecessary ARIA.',
  'Keyboard testing exposes issues that mouse-only testing can hide.',
  'Accessibility settings need to be accessible themselves.',
  'Increasing text size can affect responsive layouts.',
  'Screen-reader support needs meaningful structure, not just ARIA attributes.',
  'Good accessibility often leads to better overall UI structure.',
];

export function LearnedSection() {
  return (
    <Row xs={1} md={2} className="g-3 learn mt-1">
      {LEARNED.map((t, i) => (
        <Col key={t} md={i === LEARNED.length - 1 ? 12 : 6}>
          <Reveal className="h-100" index={i % 2}>
            <Card className="h-100"><Icon name="check" /><span>{t}</span></Card>
          </Reveal>
        </Col>
      ))}
    </Row>
  );
}

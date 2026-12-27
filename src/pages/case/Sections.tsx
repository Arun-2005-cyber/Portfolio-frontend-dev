import { Card, Col, Row } from 'react-bootstrap';
import { Icon } from '../../components/Icon';
import { Reveal } from '../../lib/motion';

export function ProblemSection() {
  return (
    <div className="prose">
      <p>Many interfaces show content in exactly one way: one text size, one spacing, one colour scheme, and controls that quietly assume a mouse. But some people need larger text, some find bright screens tiring, and some use only a keyboard or a screen reader.</p>
      <p>The goal was a React UI where people can adjust how content is presented, and where everything stays usable with a keyboard and assistive technology.</p>
    </div>
  );
}

const APPROACH = [
  ['Reading settings', 'Text size, line height, light and dark appearance, and invert and grayscale colours, all adjustable from one panel.'],
  ['Reading mask', 'A band that keeps the current lines clear and dims the rest of the page.'],
  ['One place for preferences', 'All settings are applied at the top of the page, so every component follows them without custom handling.'],
  ['Keyboard and screen-reader support', 'Native HTML controls, visible focus, a skip link, image descriptions and clear labels.'],
  ['Flexible layouts', 'Relative units and wrapping layouts, so larger text has room to grow.'],
] as const;

export function ApproachSection() {
  return (
    <ol className="steps" style={{ marginTop: '1.4rem' }}>
      {APPROACH.map(([t, d]) => (
        <li key={t}><b>{t}.</b> {d}</li>
      ))}
    </ol>
  );
}

const LEARNED = [
  'Accessibility is easier when it is considered during UI development, not added afterwards.',
  'Semantic HTML is often better than adding unnecessary ARIA.',
  'Keyboard testing exposes issues that mouse-only testing can hide.',
  'Accessibility settings need to be accessible themselves.',
];

export function LearnedSection() {
  return (
    <Row xs={1} md={2} className="g-3 learn mt-1">
      {LEARNED.map((t, i) => (
        <Col key={t}>
          <Reveal className="h-100" index={i % 2}>
            <Card className="h-100"><Icon name="check" /><span>{t}</span></Card>
          </Reveal>
        </Col>
      ))}
    </Row>
  );
}

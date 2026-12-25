import { useRef, type ReactNode } from 'react';
import { Button, Card, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { Icon } from '../components/Icon';
import MiniApp from '../components/MiniApp';
import { usePageEffects, useScrollSpy } from '../lib/hooks';
import { Parallax, Reveal, SlideIn, TypeIn } from '../lib/motion';
import { ApproachSection, BeforeAfterSection, ChallengesSection, LearnedSection, ProblemSection, RequirementsSection, ResultsSection, TestingSection } from './case/Sections';
import { ComponentsSection, KeyboardSection, ScreenReaderSection } from './case/Demos';
import FeatureDemos from './case/FeatureDemos';
import Playground from './case/Playground';
import WcagSection from './case/Wcag';

type Sec = { id: string; toc: string; eyebrow: string; title: string; body: ReactNode; intro?: ReactNode };

const SECTIONS: Sec[] = [
  { id: 'cs-problem', toc: 'Problem', eyebrow: '01 · Problem', title: 'One fixed presentation doesn’t fit every reader', body: <ProblemSection /> },
  { id: 'cs-req', toc: 'Requirements', eyebrow: '02 · Accessibility requirements', title: 'What the interface needed to do', body: <RequirementsSection /> },
  { id: 'cs-features', toc: 'Features', eyebrow: '03 · Features implemented', title: 'Accessibility features, one at a time', intro: 'Each feature below has a small live demo. Use the buttons to compare each one with and without the feature. Screen-reader support and keyboard access have their own sections after this.', body: <FeatureDemos /> },
  { id: 'cs-approach', toc: 'Technical approach', eyebrow: '04 · Technical approach', title: 'One preferences object, applied at the root', body: <ApproachSection /> },
  { id: 'cs-kb', toc: 'Keyboard', eyebrow: '05 · Keyboard accessibility', title: 'Everything reachable, everything visible', body: <KeyboardSection /> },
  { id: 'cs-sr', toc: 'Screen readers', eyebrow: '06 · Screen-reader accessibility', title: 'Improving screen-reader accessibility', body: <ScreenReaderSection /> },
  { id: 'cs-cmp', toc: 'Components', eyebrow: '07 · Accessible components', title: 'Common components and what each one needs', body: <ComponentsSection /> },
  { id: 'cs-wcag', toc: 'WCAG', eyebrow: '08 · WCAG concepts', title: 'WCAG principles considered during implementation', body: <WcagSection /> },
  { id: 'cs-ba', toc: 'Before / after', eyebrow: '09 · Before and after', title: 'What changed in the interface', body: <BeforeAfterSection /> },
  { id: 'cs-test', toc: 'Testing', eyebrow: '10 · Testing and validation', title: 'How the work is checked', body: <TestingSection /> },
  { id: 'cs-play', toc: 'Playground', eyebrow: '11 · Interactive demonstration', title: 'Try the Accessibility Features', intro: 'Explore some of the accessibility concepts implemented in the UI. These controls change only the sample article, not the rest of this page. They work with a keyboard too: Tab to a group, arrow keys to change the option.', body: <Playground /> },
  { id: 'cs-chal', toc: 'Challenges', eyebrow: '12 · Challenges', title: 'What made this tricky', body: <ChallengesSection /> },
  { id: 'cs-res', toc: 'Results', eyebrow: '13 · Results and improvements', title: 'What the interface gained', body: <ResultsSection /> },
  { id: 'cs-learn', toc: 'What I learned', eyebrow: '14 · What I learned', title: 'Takeaways', body: <LearnedSection /> },
];
const IDS = SECTIONS.map((s) => s.id);

const META: [string, string][] = [
  ['Role', 'React UI Developer'],
  ['Focus', 'Accessibility-focused UI development'],
  ['Technology', 'React · TypeScript'],
  ['Standards / concepts', 'WCAG · Keyboard accessibility · Screen readers'],
];

export default function CaseStudy() {
  const reduce = !!useReducedMotion();
  const h1 = useRef<HTMLHeadingElement>(null);
  usePageEffects('Accessibility-Focused React UI', h1);
  const active = useScrollSpy(IDS);
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  return (
    <>
      <section className="page-head" style={{ paddingBottom: 0 }}>
        <Container className="wrap">
          <SlideIn>
            <Link className="back" to="/projects"><span aria-hidden="true">&larr;</span> Back to Portfolio</Link>
          </SlideIn>
          <SlideIn delay={0.06}><p className="eyebrow" style={{ marginTop: '1.6rem' }}>Case study</p></SlideIn>
          <SlideIn delay={0.12}><h1 tabIndex={-1} ref={h1}>Accessibility-Focused React UI</h1></SlideIn>
          <SlideIn delay={0.18}>
            <p>Designing and implementing accessible UI experiences in React through customizable visual presentation, reading assistance, keyboard interaction, and screen-reader support.</p>
          </SlideIn>
          <SlideIn delay={0.24}>
            <dl className="cs-meta">
              {META.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="cta-row" style={{ marginTop: '1.4rem' }}>
              <Button variant="primary" onClick={() => jump('cs-play')}>Try the playground <Icon name="arrow" /></Button>
            </div>
          </SlideIn>
          <Reveal>
            <Card className="cs-hero-art" role="img" aria-label="Illustration of a React reader app next to an accessibility settings panel with text size, line height, appearance, color, reading mask and screen reader options.">
              <Parallax className="w-100" distance={16}><MiniApp /></Parallax>
            </Card>
          </Reveal>
          <p className="art-cap">Illustrative UI of the accessibility settings panel.</p>
        </Container>
      </section>

      <Container className="wrap cs-layout">
        <nav className="toc" aria-label="On this page">
          <p>On this page</p>
          {SECTIONS.map((s) => (
            <button key={s.id} type="button" aria-current={active === s.id ? 'true' : undefined} onClick={() => jump(s.id)}>
              {s.toc}
            </button>
          ))}
        </nav>
        <div className="cs-body">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="cs-sec">
              <TypeIn><p className="eyebrow">{s.eyebrow}</p></TypeIn>
              <SlideIn delay={0.06}><h2>{s.title}</h2></SlideIn>
              {s.intro ? <SlideIn delay={0.1}><div className="prose"><p>{s.intro}</p></div></SlideIn> : null}
              {s.body}
            </section>
          ))}
        </div>
      </Container>

      <Container className="wrap cs-end">
        <Link className="back" to="/projects"><span aria-hidden="true">&larr;</span> Back to Portfolio</Link>
      </Container>
    </>
  );
}

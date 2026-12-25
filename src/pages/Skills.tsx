import { useState, type CSSProperties } from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import PageHead from '../components/PageHead';
import { TechIcon } from '../components/TechIcon';
import { PRINCIPLES, SKILL_GROUPS, SKILL_USAGE } from '../data/content';
import { DrawLine, Reveal, SlideIn, Stagger, StaggerItem } from '../lib/motion';
import { CASE_PATH } from '../lib/site';
import LinkButton from '../components/LinkButton';

export default function Skills() {
  const [selected, setSelected] = useState<string | null>(null);
  const uses = selected ? SKILL_USAGE[selected] ?? [] : [];
  const note = SKILL_GROUPS.find((g) => g.skills.some((s) => s.name === selected))?.note;
  const toggle = (name: string) => setSelected(selected === name ? null : name);
  return (
    <>
      <PageHead eyebrow="Skills" docTitle="Skills" title="Tools I build with">
        A frontend core backed by enough backend knowledge to ship full features end to end.
      </PageHead>
      <Container className="wrap">
        <div className="stack-grid">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} className={`stack-span-${g.span}`} index={i % 3}>
              <section className="stack-card" aria-label={g.title}>
                <div className="stack-head">
                  <h2>{g.title}</h2>
                  <span className="num" aria-hidden="true">{String(g.skills.length).padStart(2, '0')}</span>
                </div>
                <DrawLine className="stack-rule" />
                <Stagger as="ul" className="tiles">
                  {g.skills.map((s) => (
                    <StaggerItem as="li" key={s.name}>
                      <button type="button" className="tile" style={{ '--brand': s.brand } as CSSProperties} aria-pressed={selected === s.name} onClick={() => toggle(s.name)}>
                        <TechIcon name={s.icon} />
                        <span>{s.name}</span>
                      </button>
                    </StaggerItem>
                  ))}
                </Stagger>
              </section>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <Card className="used-in" role="status" aria-live="polite">
            {selected && !uses.length ? (
              <span>
                <strong>{selected}</strong> {note}
              </span>
            ) : selected ? (
              <>
                <strong>{selected} is used in:</strong>
                {uses.map((u) => (
                  <Link key={u.label} to={u.to}>
                    {u.label}
                  </Link>
                ))}
              </>
            ) : (
              <span className="hint">Select a skill above to see where I have used it.</span>
            )}
          </Card>
        </Reveal>
      </Container>

      <section className="section">
        <Container className="wrap">
          <SlideIn>
            <p className="eyebrow">Accessibility principles</p>
            <h2>Built for more ways to interact</h2>
          </SlideIn>
          <Row xs={1} md={2} className="g-4 mt-1">
            {PRINCIPLES.map((p, i) => (
              <Col key={p.title}>
                <SlideIn from={i % 2 ? 'right' : 'left'}>
                  <div className="principle">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </SlideIn>
              </Col>
            ))}
          </Row>
          <SlideIn>
            <div className="cta-row" style={{ marginTop: '2rem' }}>
              <LinkButton to="/projects" variant="primary">
                See these skills in projects <Icon name="arrow" />
              </LinkButton>
              <LinkButton to={CASE_PATH} variant="ghost">
                Read the accessibility case study
              </LinkButton>
            </div>
          </SlideIn>
        </Container>
      </section>
    </>
  );
}

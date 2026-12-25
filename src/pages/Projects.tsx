import { useMemo, useState } from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import CardPile from '../components/CardPile';
import { CaseCard, ProjectCard } from '../components/Cards';
import { Icon } from '../components/Icon';
import PageHead from '../components/PageHead';
import { MINI_PROJECTS, PROJECTS } from '../data/content';
import { Enter, SlideIn } from '../lib/motion';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'react', label: 'React' },
  { key: 'node', label: 'Node.js' },
  { key: 'django', label: 'Django' },
] as const;

export default function Projects() {
  const [filter, setFilter] = useState<string>('all');
  const shown = useMemo(() => PROJECTS.filter((p) => filter === 'all' || p.filters.includes(filter)), [filter]);
  return (
    <>
      <PageHead eyebrow="Projects" docTitle="Projects" title="Things I have built">
        Full-stack applications, inclusive engineering, and focused React builds.
      </PageHead>
      <Container className="wrap">
        <SlideIn>
          <div className="filters" role="group" aria-label="Filter projects by technology">
            {FILTERS.map((f) => (
              <button key={f.key} type="button" className="fchip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
                {f.label}
              </button>
            ))}
            <span className="count" role="status" aria-live="polite">
              Showing {shown.length} project{shown.length === 1 ? '' : 's'}
            </span>
          </div>
        </SlideIn>
        <CardPile>
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
          <CaseCard key="case" />
        </CardPile>
      </Container>

      <section className="section">
        <Container className="wrap">
          <SlideIn>
            <h2>Mini projects</h2>
            <p className="sub">Small builds used to practise layout, state and API work.</p>
          </SlideIn>
          <Row xs={1} md={3} className="g-3 mt-1">
            {MINI_PROJECTS.map((m, i) => (
              <Col key={m.title}>
                <Enter kind="deal" className="h-100" index={i}>
                  <Card className="mini lift h-100">
                    <div className="mini-row">
                      <span className="chip-ico">
                        <Icon name="code" />
                      </span>
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                    <div className="stack-line">{m.stack}</div>
                  </Card>
                </Enter>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

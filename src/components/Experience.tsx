import { Card, Container } from 'react-bootstrap';
import { EXPERIENCE } from '../data/content';
import { Reveal, SlideIn, Stagger, StaggerItem } from '../lib/motion';

export default function Experience() {
  return (
    <section className="section" aria-labelledby="experience-title">
      <Container className="wrap">
        <SlideIn>
          <p className="eyebrow">Career</p>
          <h2 id="experience-title">Work experience</h2>
        </SlideIn>
        <div className="jobs">
          {EXPERIENCE.map((job) => (
            <Reveal key={`${job.company}-${job.period}`}>
              <Card as="article" className="job">
                <div className="job-meta">
                  <p className="job-period">{job.period}</p>
                  <h3>{job.role}</h3>
                  <p className="job-company">{job.company}</p>
                  <p className="job-place">{job.location}</p>
                </div>
                <div className="job-body">
                  <Stagger as="ul" className="points">
                    {job.points.map((p) => (
                      <StaggerItem as="li" key={p}>
                        {p}
                      </StaggerItem>
                    ))}
                  </Stagger>
                  <ul className="tags" aria-label="Technologies">
                    {job.tags.map((t) => (
                      <li className="tag" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

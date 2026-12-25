import { Card } from 'react-bootstrap';
import { useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTilt } from '../lib/hooks';
import { ClipReveal, Parallax, Reveal, Stagger, StaggerItem } from '../lib/motion';
import { prefetchRoute } from '../lib/routes';
import { CASE_PATH } from '../lib/site';
import { EcomArt, PowerArt, SocialArt } from './Art';
import { Icon } from './Icon';
import MiniApp from './MiniApp';
import LinkButton from './LinkButton';

const ART = { ecom: EcomArt, social: SocialArt, power: PowerArt } as const;

export type ProjectInfo = {
  id: string;
  art: keyof typeof ART;
  title: string;
  description: string;
  tags: string[];
  points?: string[];
  badge?: string;
  repo: string;
};

export function ProjectCard({ project, index = 0 }: { project: ProjectInfo; index?: number }) {
  const reduce = !!useReducedMotion();
  const tilt = useTilt<HTMLDivElement>(reduce);
  const seen = useInView(tilt, { once: true, amount: 0.25 });
  const Art = ART[project.art];
  return (
    <Reveal className="h-100" index={index}>
      <Card as="article" ref={tilt} className={`p-card lift h-100${seen ? ' seen' : ''}`}>
        <div className="art-wrap">
          <ClipReveal>
            <Parallax distance={10} scale={1.1}>
              <Art />
            </Parallax>
          </ClipReveal>
          {project.badge ? <span className="badge">{project.badge}</span> : null}
        </div>
        <div className="body">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {project.points ? (
            <Stagger as="ul" className="points">
              {project.points.map((p) => (
                <StaggerItem as="li" key={p}>
                  {p}
                </StaggerItem>
              ))}
            </Stagger>
          ) : null}
          <Stagger as="ul" className="tags" label="Technologies">
            {project.tags.map((t) => (
              <StaggerItem as="li" className="tag" key={t}>
                {t}
              </StaggerItem>
            ))}
          </Stagger>
          <a className="repo-link" href={project.repo} target="_blank" rel="noopener noreferrer">
            <Icon name="github" />
            <span>
              View code{' '}
              <span className="sr">for {project.title} on GitHub (opens in a new tab)</span>
            </span>
            <span className="go"><Icon name="external" /></span>
          </a>
        </div>
      </Card>
    </Reveal>
  );
}

/** Entry card for the accessibility case study; the whole card is one link. */
export function CaseCard() {
  const reduce = !!useReducedMotion();
  const tilt = useTilt<HTMLDivElement>(reduce);
  return (
    <Reveal className="h-100">
      <Card as="article" ref={tilt} className="case-band case-card lift h-100">
        <ClipReveal className="case-art">
          <Parallax className="w-100" distance={14}>
            <div aria-hidden="true">
              <MiniApp />
            </div>
          </Parallax>
        </ClipReveal>
        <div className="body">
          <p className="eyebrow">Case study</p>
          <h3>Accessibility-Focused React UI</h3>
          <p className="desc">
            An accessibility-focused React UI featuring text scaling, line-height control, color modes, reading assistance, keyboard navigation, and screen-reader-friendly implementation.
          </p>
          <ul className="tags" aria-label="Technologies">
            {['React', 'TypeScript', 'WCAG', 'Accessibility'].map((t) => (
              <li className="tag" key={t}>
                {t}
              </li>
            ))}
          </ul>
          <LinkButton to={CASE_PATH} variant="primary" className="cta" style={{ justifySelf: 'start' }} onPointerEnter={() => prefetchRoute(CASE_PATH)} onFocus={() => prefetchRoute(CASE_PATH)}>
            Read the case study <span className="arr" aria-hidden="true">&rarr;</span>
          </LinkButton>
        </div>
      </Card>
    </Reveal>
  );
}

export function ArrowLink({ to, children }: { to: string; children: string }) {
  return (
    <Link className="link-arrow" to={to} onPointerEnter={() => prefetchRoute(to)}>
      {children} <Icon name="arrow" />
    </Link>
  );
}

import { useEffect, useRef, type CSSProperties } from 'react';
import { Container } from 'react-bootstrap';
import { useReducedMotion } from 'framer-motion';
import CardPile from '../components/CardPile';
import { ArrowLink, CaseCard, ProjectCard } from '../components/Cards';
import Experience from '../components/Experience';
import { Icon } from '../components/Icon';
import ResumeButton from '../components/ResumeButton';
import SocialLinks from '../components/SocialLinks';
import { PROJECTS, ROTATOR } from '../data/content';
import { usePageEffects, useRotator } from '../lib/hooks';
import { SlideIn } from '../lib/motion';
import LinkButton from '../components/LinkButton';
import ToolSwarm from '../components/ToolSwarm';

const vars = (o: Record<string, string | number>) => o as CSSProperties;

function Word({ i, children }: { i: number; children: string }) {
  return (
    <span className="w">
      <span className="wi" style={vars({ '--i': i })}>
        {children}
      </span>
    </span>
  );
}

export default function Home() {
  const reduce = !!useReducedMotion();
  const h1 = useRef<HTMLHeadingElement>(null);
  const hero = useRef<HTMLElement>(null);
  const { text, swap } = useRotator(ROTATOR, reduce);
  usePageEffects('Home', h1);

  // Cursor parallax on the hero (fine pointers only)
  useEffect(() => {
    const el = hero.current;
    if (!el || reduce || typeof window.matchMedia !== 'function' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const leave = () => {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [reduce]);

  return (
    <>
      <section className="hero" ref={hero}>
        <div className="hero-deco" aria-hidden="true">
          <svg viewBox="0 0 600 600" focusable="false">
            <g fill="none" stroke="var(--line)" strokeWidth="1.2">
              <circle className="draw" style={vars({ '--d': '.15s' })} pathLength="1" cx="300" cy="300" r="120" />
              <circle className="draw" style={vars({ '--d': '.4s' })} pathLength="1" cx="300" cy="300" r="200" />
              <circle className="ring-fade" cx="300" cy="300" r="280" strokeDasharray="3 9" />
            </g>
            <circle className="dot" style={vars({ '--d': '1.3s', '--o': 0.8 })} cx="300" cy="100" r="9" fill="var(--accent)" />
            <circle className="dot" style={vars({ '--d': '1.5s', '--o': 0.45 })} cx="300" cy="300" r="4" fill="var(--accent)" />
            <circle className="dot" style={vars({ '--d': '1.7s', '--o': 0.4 })} cx="580" cy="300" r="5" fill="var(--muted)" />
          </svg>
        </div>
        <Container className="wrap hero-in">
          <p className="eyebrow hu" style={vars({ '--d': '.05s' })}>
            React &middot; Accessibility &middot; Systems
          </p>
          <h1 tabIndex={-1} ref={h1}>
            <span className="ln l1">
              <i>
                <span className="hi">
                  <Word i={0}>Hi,</Word> <Word i={1}>I&rsquo;m</Word>
                </span>{' '}
                <span className="nm">
                  <Word i={2}>Arunprakash</Word> <Word i={3}>S</Word>
                </span>{' '}
                <span className="wave" aria-hidden="true">
                  <svg viewBox="-1 -1 26 26" focusable="false">
                    <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                    <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                    <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                  </svg>
                </span>
              </i>
            </span>
            <span className="ln l2">
              <i>
                <Word i={4}>&mdash;</Word> <Word i={5}>Frontend</Word> <Word i={6}>Developer</Word>
              </i>
            </span>
          </h1>
          <p className="rotator hu" style={vars({ '--d': '.5s' })} aria-hidden="true">
            I build <span id="rot" className={swap ? 'swap' : undefined}>{text}</span>
          </p>
          <p className="lede hu" style={vars({ '--d': '.6s' })}>
            Frontend Developer focused on creating responsive, accessible, and scalable web applications using modern frontend technologies.
          </p>
          <div className="cta-row hu" style={vars({ '--d': '.72s' })}>
            <ResumeButton />
            <LinkButton to="/projects" variant="ghost">
              View Projects <Icon name="arrow" />
            </LinkButton>
          </div>
          <SocialLinks className="socials hu" />
        </Container>
        <div className="cue" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </section>

      <ToolSwarm />

      <Experience />

      <section className="section">
        <Container className="wrap">
          <SlideIn>
            <p className="eyebrow">Selected work</p>
            <h2>Featured projects</h2>
            <p className="sub">Full-stack applications shaped by thoughtful architecture and inclusive interaction.</p>
          </SlideIn>
          <CardPile>
            {PROJECTS.slice(0, 2).map((p) => (
              <ProjectCard key={p.id} project={{ ...p, points: undefined, badge: undefined }} />
            ))}
            <CaseCard key="case" />
          </CardPile>
          <SlideIn>
            <p className="end-link" style={{ marginTop: '1.5rem' }}>
              <ArrowLink to="/projects">See all projects</ArrowLink>
            </p>
          </SlideIn>
        </Container>
      </section>
    </>
  );
}

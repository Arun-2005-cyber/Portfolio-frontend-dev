import { useRef, type CSSProperties } from 'react';
import { m, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { SKILL_GROUPS } from '../data/content';
import { TechIcon } from './TechIcon';

const TOOLS = SKILL_GROUPS.flatMap((g) => g.skills);

type Tool = (typeof TOOLS)[number];

function Tile({ tool, i, progress, still }: { tool: Tool; i: number; progress: MotionValue<number>; still: boolean }) {
  // Fixed, irregular start positions: spread sideways from the middle, alternating above and below
  const side = i - (TOOLS.length - 1) / 2;
  const fromX = side * 34 + ((i * 53) % 90) - 45;
  const fromY = (i % 2 ? 1 : -1) * (60 + ((i * 37) % 80));
  const start = (i % 6) * 0.05;
  const range = [start, start + 0.75];
  const x = useTransform(progress, range, [fromX, 0]);
  const y = useTransform(progress, range, [fromY, 0]);
  const rotate = useTransform(progress, range, [(i % 2 ? 1 : -1) * (70 + ((i * 29) % 110)), 0]);
  const scale = useTransform(progress, range, [0.45, 1]);
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <m.span className="swarm-item" style={still ? undefined : { x, y, rotate, scale, opacity }}>
      <span className="swarm-tile" style={{ '--brand': tool.brand } as CSSProperties}>
        <TechIcon name={tool.icon} />
      </span>
    </m.span>
  );
}

/** Skill icons that start scattered and gather into rows as the page scrolls. Decorative: the named list is on the Skills page. */
export default function ToolSwarm() {
  const ref = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.55'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, restDelta: 0.001 });
  return (
    <div className="swarm" ref={ref} aria-hidden="true">
      <div className="wrap swarm-row">
        {TOOLS.map((tool, i) => (
          <Tile key={tool.name} tool={tool} i={i} progress={progress} still={still} />
        ))}
      </div>
    </div>
  );
}

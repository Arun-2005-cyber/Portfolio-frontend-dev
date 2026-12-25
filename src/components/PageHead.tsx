import { useRef, type ReactNode } from 'react';
import { Container } from 'react-bootstrap';
import { usePageEffects } from '../lib/hooks';
import { RiseText, SlideIn } from '../lib/motion';

/** Standard page header: sets the tab title, focuses the heading and slides in. */
export default function PageHead({ eyebrow, title, docTitle, children }: { eyebrow: string; title: string; docTitle: string; children?: ReactNode }) {
  const h1 = useRef<HTMLHeadingElement>(null);
  usePageEffects(docTitle, h1);
  return (
    <section className="page-head">
      <Container className="wrap">
        <SlideIn>
          <p className="eyebrow">{eyebrow}</p>
        </SlideIn>
        <h1 tabIndex={-1} ref={h1}>
          <RiseText text={title} />
        </h1>
        {children ? (
          <SlideIn delay={0.16}>
            <p>{children}</p>
          </SlideIn>
        ) : null}
      </Container>
    </section>
  );
}

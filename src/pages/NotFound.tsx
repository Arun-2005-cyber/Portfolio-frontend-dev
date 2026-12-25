import { useRef } from 'react';
import { Container } from 'react-bootstrap';
import { usePageEffects } from '../lib/hooks';
import LinkButton from '../components/LinkButton';

export default function NotFound() {
  const h1 = useRef<HTMLHeadingElement>(null);
  usePageEffects('Page not found', h1);
  return (
    <section className="error-fallback">
      <Container className="wrap">
        <p className="eyebrow">404</p>
        <h1 tabIndex={-1} ref={h1} style={{ margin: '0.6rem 0 1rem', fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}>
          Page not found
        </h1>
        <p style={{ color: 'var(--muted)', maxWidth: '52ch', marginBottom: '1.5rem' }}>
          The page you are looking for does not exist or has moved. Check the address, or head back to the portfolio.
        </p>
        <LinkButton to="/" variant="primary">
          Back to home
        </LinkButton>
      </Container>
    </section>
  );
}

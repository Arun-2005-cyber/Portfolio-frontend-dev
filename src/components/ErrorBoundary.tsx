import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Alert, Button } from 'react-bootstrap';
import { describeError, isChunkError, reportError } from '../lib/report';

type Props = { children: ReactNode; scope: 'app' | 'page'; resetKey?: unknown };
type State = { error: Error | null };

export function ErrorFallback({ error, onRetry }: { error: Error; onRetry: () => void }) {
  const chunk = isChunkError(error);
  return (
    <div className="error-fallback container wrap">
      <Alert variant="danger" role="alert">
        <Alert.Heading as="h2">{chunk ? 'This page could not be loaded' : 'Something went wrong'}</Alert.Heading>
        <p>
          {chunk
            ? 'Your connection may have dropped, or the site was just updated. Check your connection and try again.'
            : 'An unexpected error stopped this page from displaying. Your other pages are fine.'}
        </p>
        {import.meta.env.DEV ? <pre>{describeError(error)}</pre> : null}
        <div className="d-flex flex-wrap gap-2">
          {chunk ? null : (
            <Button variant="primary" onClick={onRetry}>
              Try again
            </Button>
          )}
          <Button variant="light" className="btn-ghost" onClick={() => window.location.reload()}>
            Reload page
          </Button>
          <a className="btn btn-ghost btn-light" href={import.meta.env.BASE_URL}>
            Go to home
          </a>
        </div>
      </Alert>
    </div>
  );
}

/** Catches render errors and failed lazy-route downloads and shows a recoverable message. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    reportError(error, `${this.props.scope} boundary${info.componentStack ? ` ${info.componentStack.split('\n')[1]?.trim() ?? ''}` : ''}`);
  }

  componentDidUpdate(prev: Props) {
    // Navigating to another page clears a page-level error
    if (this.state.error && prev.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return <ErrorFallback error={error} onRetry={this.reset} />;
  }
}

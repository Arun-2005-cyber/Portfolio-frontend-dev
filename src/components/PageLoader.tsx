import { Spinner } from 'react-bootstrap';
import { useDelayedFlag } from '../lib/hooks';

/** Route loading state. The spinner only appears if loading takes longer than 200 ms. */
export default function PageLoader({ label = 'Loading page' }: { label?: string }) {
  const show = useDelayedFlag(200);
  return (
    <div className="page-loader" role="status" aria-live="polite">
      {show ? (
        <>
          <Spinner animation="border" aria-hidden="true" />
          <span>{label}...</span>
        </>
      ) : null}
    </div>
  );
}

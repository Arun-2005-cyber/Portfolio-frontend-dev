import { Alert } from 'react-bootstrap';
import { useOnline } from '../lib/hooks';

export default function OfflineBanner() {
  const online = useOnline();
  if (online) return null;
  return (
    <Alert variant="warning" className="offline-banner" role="status">
      You appear to be offline. Pages you have not opened yet may not load until you reconnect.
    </Alert>
  );
}

import { RESUME_URL } from '../lib/site';
import { Icon } from './Icon';

/** Opens the resume PDF in a new tab, where the browser's viewer can save or print it. */
export default function ResumeButton({ label = 'Download Resume' }: { label?: string }) {
  return (
    <a className="btn btn-primary" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
      <Icon name="download" />
      <span>
        {label} <span className="sr">(PDF, opens in a new tab)</span>
      </span>
    </a>
  );
}

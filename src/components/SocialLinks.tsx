import { LINKS, MAILTO } from '../lib/site';
import { Icon } from './Icon';

export default function SocialLinks({ className = 'socials' }: { className?: string }) {
  return (
    <div className={className}>
      <a className="icon-link" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
        <Icon name="github" />
      </a>
      <a className="icon-link" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
        <Icon name="linkedin" />
      </a>
      <a className="icon-link" href={MAILTO} aria-label="Send an email">
        <Icon name="mail" />
      </a>
    </div>
  );
}

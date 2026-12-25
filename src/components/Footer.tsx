import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { RiseText } from '../lib/motion';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer>
      <Container className="wrap">
        <SocialLinks />
        <p>&copy; {new Date().getFullYear()} Arunprakash S &middot; Frontend Developer</p>
        <Link className="accent" to="/contact">
          Let&rsquo;s work together
        </Link>
        <div className="big-name" aria-hidden="true">
          <RiseText text="Arunprakash S" by="letter" />
        </div>
      </Container>
    </footer>
  );
}

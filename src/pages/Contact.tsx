import { useState } from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import { Icon } from '../components/Icon';
import PageHead from '../components/PageHead';
import { useToast } from '../components/Toasts';
import { Enter, Reveal } from '../lib/motion';
import { reportError } from '../lib/report';
import { EMAIL, LINKS, MAILTO, MAILTO_HELLO, RESUME_URL } from '../lib/site';

function CopyEmail() {
  const { notify } = useToast();
  const [busy, setBusy] = useState(false);
  async function copy() {
    setBusy(true);
    try {
      await navigator.clipboard.writeText(EMAIL);
      notify({ variant: 'success', title: 'Email address copied' });
    } catch (error) {
      reportError(error, 'copy email');
      notify({ variant: 'danger', title: 'Could not copy', message: `Please copy it manually: ${EMAIL}` });
    } finally {
      setBusy(false);
    }
  }
  return (
    <button className="copy-btn" type="button" onClick={copy} disabled={busy} aria-label="Copy email address">
      <Icon name="copy" size={16} /> Copy
    </button>
  );
}

export default function Contact() {
  return (
    <>
      <PageHead eyebrow="Contact" docTitle="Contact" title="Let’s talk">
        Share a project idea, accessibility challenge, or collaboration proposal.
      </PageHead>
      <Container className="wrap" style={{ paddingBottom: '4rem' }}>
        <Row xs={1} md={2} className="g-3">
          <Col>
            <Enter kind="flip">
              <Card className="c-card">
                <span className="ib"><Icon name="mail" /></span>
                <span>
                  <small>Email</small>
                  <b><a href={MAILTO}>{EMAIL}</a></b>
                </span>
                <CopyEmail />
              </Card>
            </Enter>
          </Col>
          <Col>
            <Enter kind="flip" index={1}>
              <Card as="a" className="c-card lift" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="ib"><Icon name="linkedin" /></span>
                <span><small>LinkedIn</small><b>in/arunprakash-s-a71a42291</b></span>
              </Card>
            </Enter>
          </Col>
          <Col>
            <Enter kind="flip" index={2}>
              <Card as="a" className="c-card lift" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                <span className="ib"><Icon name="github" /></span>
                <span><small>GitHub</small><b>@Arun-2005-cyber</b></span>
              </Card>
            </Enter>
          </Col>
          <Col>
            <Enter kind="flip" index={3}>
              <Card as="a" className="c-card lift" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                <span className="ib"><Icon name="download" /></span>
                <span>
                  <small>Resume</small>
                  <b>Download PDF{' '}<span className="sr">(opens in a new tab)</span></b>
                </span>
              </Card>
            </Enter>
          </Col>
        </Row>
        <Reveal>
          <Card className="email-cta">
            <h2>Prefer email?</h2>
            <p>Write to me directly. This opens your default email app with my address already filled in.</p>
            <a className="btn btn-primary" href={MAILTO_HELLO}>
              <Icon name="mail" /> Email me
            </a>
          </Card>
        </Reveal>
      </Container>
    </>
  );
}

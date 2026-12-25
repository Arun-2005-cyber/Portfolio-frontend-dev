import { Card, Col, Container, Row } from 'react-bootstrap';
import Experience from '../components/Experience';
import { Icon, type IconName } from '../components/Icon';
import PageHead from '../components/PageHead';
import { Enter, InkText, Parallax, Reveal, SlideIn } from '../lib/motion';
import LinkButton from '../components/LinkButton';

const INFO: { icon: IconName; title: string; text: string }[] = [
  { icon: 'cap', title: 'Education', text: 'Bachelor of Science in Computer Science, Periyar University, 2025' },
  { icon: 'spark', title: 'Engineering focus', text: 'Building responsive interfaces with reliable state, clear interaction patterns, and accessibility considered throughout delivery.' },
  { icon: 'code', title: 'Currently sharpening', text: 'TypeScript, Next.js, Tailwind CSS, and modern React tooling.' },
  { icon: 'database', title: 'GUVI MERN Stack Certificate', text: 'Completed MERN stack training covering JavaScript, React, Node.js, Express, Bootstrap, and MongoDB.' },
];

export default function About() {
  return (
    <>
      <PageHead eyebrow="About me" docTitle="About" title="A frontend developer who cares about the details" />
      <Container className="wrap">
        <div className="about-top">
          <Enter kind="swing">
            <Parallax distance={32}>
              <div className="frame-wrap">
                <figure className="frame">
                  {/* To use your photo, replace the initials with: <img src="/photo.jpg" alt="Arunprakash S" /> */}
                  <div className="photo" role="img" aria-label="Portrait placeholder for Arunprakash S"><img src="/arun.png" alt="Arunprakash S" /></div>
                  <figcaption>
                    Arunprakash S.<small>Frontend developer</small>
                  </figcaption>
                </figure>
              </div>
            </Parallax>
          </Enter>
          <SlideIn from="right">
            <InkText>
              {"Frontend Developer focused on creating responsive, accessible, and scalable web applications using modern frontend technologies. I enjoy turning designs into clean component architectures, keeping state predictable with Redux, and making sure every screen works just as well on a phone as it does on a desktop."}
            </InkText>
             <LinkButton to="/contact" variant="primary" className="about-say-hello">
                  Let's talk <Icon name="arrow" />
                </LinkButton>
          </SlideIn>
        </div>
        <Row xs={1} md={2} xl={4} className="g-3 mt-3">
          {INFO.map((c, i) => (
            <Col key={c.title}>
              <Reveal className="h-100" index={i}>
                <Card className="info h-100">
                  <Icon name={c.icon} />
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </Card>
              </Reveal>
            </Col>
          ))}
        </Row>
        <Reveal>
          <Card className="how">
            <h3>
              <Icon name="pin" /> How I work
            </h3>
            <ul>
              <li>Component-first React with reusable, accessible UI patterns.</li>
              <li>Responsive layouts tested from 320px up to wide desktop.</li>
              <li>Full-stack awareness: REST APIs with Node.js/Express and Django.</li>
            </ul>
          </Card>
        </Reveal>
      </Container>

      <Experience />

      <Container className="wrap">
        <div className="cta-end" style={{ paddingTop: 0 }}>
          <SlideIn>
            <LinkButton to="/skills" variant="ghost">
              Explore my skills <Icon name="arrow" />
            </LinkButton>
          </SlideIn>
        </div>
      </Container>
    </>
  );
}

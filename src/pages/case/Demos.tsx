import { useState, type ReactNode } from 'react';
import { Button, Card, Col, Form, Modal, Row, Tab, Tabs } from 'react-bootstrap';
import { Icon } from '../../components/Icon';
import { Reveal, Stagger, StaggerItem } from '../../lib/motion';

const noNav = (e: { preventDefault: () => void }) => e.preventDefault();

function Flow({ label, nodes, hot }: { label: string; nodes: string[]; hot: number }) {
  return (
    <Stagger className="flow" label={label}>
      {nodes.flatMap((n, i) => [
        <StaggerItem as="span" className={`node${i === hot ? ' hot' : ''}`} key={n}>{n}</StaggerItem>,
        i < nodes.length - 1 ? <StaggerItem as="span" className="arrow" key={`a${i}`}><span aria-hidden="true">&rarr;</span></StaggerItem> : null,
      ])}
    </Stagger>
  );
}

/* ------------------------------------------------------------- Keyboard */

const KEYS: [string, string][] = [
  ['Tab', 'Move focus to the next control'],
  ['Shift + Tab', 'Move focus back'],
  ['Enter', 'Activate links and buttons'],
  ['Space', 'Press buttons, toggle checkboxes'],
  ['Esc', 'Close dialogs and menus'],
  ['\u2190 \u2192 \u2191 \u2193', 'Move within tabs and radio groups'],
];

export function KeyboardSection() {
  const [focus, setFocus] = useState('nothing yet');
  const [key, setKey] = useState('\u2013');
  return (
    <>
      <div className="prose"><p>Interactive elements should be reachable and usable with a keyboard, and it should always be clear where focus is. The settings panel follows the same rule.</p></div>
      <Flow label="Keyboard navigation flow" nodes={['Tab', 'Navigation', 'Main content', 'Interactive elements', 'Forms', 'Actions']} hot={0} />
      <Row xs={1} md={2} lg={3} className="g-2 keys-row my-2">
        {KEYS.map(([k, t], i) => (
          <Col key={k}>
            <Reveal index={i} className="h-100">
              <Card className="key-item h-100">
                <span className="keycap">{k}</span>
                <p>{t}</p>
              </Card>
            </Reveal>
          </Col>
        ))}
      </Row>
      <Card
        className="kb-demo"
        onFocus={(e) => setFocus(e.target.getAttribute('data-kb') ?? focus)}
        onKeyDown={(e) => setKey(e.shiftKey && e.key === 'Tab' ? 'Shift + Tab' : e.key === ' ' ? 'Space' : e.key)}
      >
        <p><b>Try it:</b> press <span className="keycap">Tab</span> to move through these controls and <span className="keycap">Shift + Tab</span> to go back. Notice the focus ring.</p>
        <div className="kb-controls">
          <a href="#docs" data-kb="Link" onClick={noNav}>Documentation</a>
          <Button variant="light" className="btn-ghost" data-kb="Button">Save</Button>
          <Form.Check type="checkbox" id="kb-remind" label="Remind me" data-kb="Checkbox" />
          <label>Name <Form.Control type="text" data-kb="Text field" autoComplete="off" /></label>
          <fieldset>
            <legend>Plan</legend>
            <Form.Check inline type="radio" name="kbplan" id="kb-free" label="Free" defaultChecked data-kb="Radio: Free" />
            <Form.Check inline type="radio" name="kbplan" id="kb-pro" label="Pro" data-kb="Radio: Pro" />
          </fieldset>
          <label>Sort <Form.Select data-kb="Select"><option>Newest</option><option>Oldest</option></Form.Select></label>
        </div>
        <div className="kb-log" aria-hidden="true"><span>Focus: <b>{focus}</b></span><span>Last key: <b>{key}</b></span></div>
      </Card>
    </>
  );
}

/* -------------------------------------------------------- Screen readers */

export function ScreenReaderSection() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="prose"><p>This isn&rsquo;t about building a screen reader. It is about building a UI that assistive technology can understand: what each control is called, what it does and what state it is in. Most of that comes from using the right HTML.</p></div>
      <Stagger className="chips-row">
        {['Semantic HTML', 'Meaningful headings', 'Accessible labels and names', 'Correct button / link semantics', 'Form labels', 'ARIA only where necessary', 'State announcements'].map((t) => (
          <StaggerItem as="span" className="tag" key={t}>{t}</StaggerItem>
        ))}
      </Stagger>
      <Flow label="How a visual control becomes an announcement" nodes={['Visual UI', 'Accessible name, role, state', 'What a screen reader announces']} hot={1} />
      <Row xs={1} md={3} className="g-3">
        <Col>
          <Reveal className="h-100">
            <Card className="sr-card h-100">
              <p className="sr-label">Search field</p>
              <div className="sr-vis" aria-hidden="true"><div className="fake-input"><Icon name="search" /> Search</div></div>
              <p className="sr-label">Announced as</p>
              <span className="ann" aria-hidden="true">&quot;Search, textbox&quot;</span>
              <pre className="snip" style={{ margin: 0 }}><code>{`<label htmlFor="q">Search</label>\n<input id="q" type="search" />`}</code></pre>
            </Card>
          </Reveal>
        </Col>
        <Col>
          <Reveal className="h-100" index={1}>
            <Card className="sr-card h-100">
              <p className="sr-label">Menu button (try it)</p>
              <div className="sr-vis" style={{ display: 'block' }}>
                <Button variant="light" className="btn-ghost" aria-expanded={open} aria-controls="sr-menu-list" onClick={() => setOpen(!open)} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
                  Menu
                </Button>
                <ul className="menu-list" id="sr-menu-list" hidden={!open}>
                  <li><a href="#overview" onClick={noNav}>Overview</a></li>
                  <li><a href="#settings" onClick={noNav}>Settings</a></li>
                </ul>
              </div>
              <p className="sr-label">Announced as</p>
              <span className="ann" aria-hidden="true">&quot;Menu, button, {open ? 'expanded' : 'collapsed'}&quot;</span>
              <pre className="snip" style={{ margin: 0 }}><code>{`<button type="button"\n  aria-expanded={open}\n  aria-controls="site-nav">\n  Menu\n</button>`}</code></pre>
            </Card>
          </Reveal>
        </Col>
        <Col>
          <Reveal className="h-100" index={2}>
            <Card className="sr-card h-100">
              <p className="sr-label">Icon-only button</p>
              <div className="sr-vis" aria-hidden="true"><span className="icon-close"><Icon name="x" /></span></div>
              <p className="sr-label">Announced as</p>
              <span className="ann" aria-hidden="true">&quot;Close, button&quot;</span>
              <pre className="snip" style={{ margin: 0 }}><code>{`<button type="button" aria-label="Close">\n  <CloseIcon aria-hidden="true" />\n</button>`}</code></pre>
            </Card>
          </Reveal>
        </Col>
      </Row>
      <p className="note"><b>Wording varies.</b> Exact announcements differ between screen readers and browsers. These examples show the idea: a name, a role and a state. Prefer native elements, and add ARIA only when HTML cannot express what a component is or does.</p>
    </>
  );
}

/* ------------------------------------------------------------ Components */

function Cmp({ title, vis, tips, index }: { title: string; vis: ReactNode; tips: ReactNode[]; index: number }) {
  return (
    <Col>
      <Reveal className="h-100" index={index}>
        <Card className="cmp h-100">
          <h3>{title}</h3>
          <div className="cmp-vis">{vis}</div>
          <ul>{tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </Card>
      </Reveal>
    </Col>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ComponentsSection() {
  const [dlg, setDlg] = useState(false);
  const [email, setEmail] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [notice, setNotice] = useState('');
  const code = (s: string) => <code>{s}</code>;
  return (
    <>
      <Row xs={1} md={2} lg={3} className="g-3 mt-1">
        <Cmp index={0} title="Button" vis={<Button variant="primary">Save changes</Button>} tips={[<>Native {code('<button>')}, no ARIA needed</>, 'Clear accessible name', 'Enter and Space work by default', 'Visible focus state']} />
        <Cmp index={1} title="Link" vis={<a href="#docs" onClick={noNav} style={{ color: 'var(--accent-text)', fontWeight: 600 }}>Read the documentation</a>} tips={[<>Real {code('<a href>')} for navigation</>, <>Descriptive text, not &ldquo;click here&rdquo;</>, 'Buttons for actions, links for places']} />
        <Cmp index={2} title="Form field" vis={<><Form.Label htmlFor="cEmail">Email</Form.Label><Form.Control id="cEmail" type="email" aria-describedby="cEmailHint" autoComplete="off" /><span className="hint" id="cEmailHint">We only use it to reply.</span></>} tips={[<>Visible {code('<label>')} tied to the input</>, <>Hint linked with {code('aria-describedby')}</>, 'Placeholder is not a label']} />
        <Cmp index={3} title="Dropdown" vis={<><Form.Label htmlFor="cSort">Sort by</Form.Label><Form.Select id="cSort"><option>Newest</option><option>Oldest</option><option>Most read</option></Form.Select></>} tips={[<>Native {code('<select>')} first</>, 'Custom menus need full keyboard patterns', 'Only build custom when native cannot do the job']} />
        <Cmp index={4} title="Modal dialog" vis={<Button variant="light" className="btn-ghost" onClick={() => setDlg(true)}>Open dialog</Button>} tips={['Focus is trapped inside', 'Esc closes it', 'Focus returns to the opener', 'Title labels the dialog']} />
        <Cmp index={5} title="Tabs" vis={
          <Tabs defaultActiveKey="overview" id="demo-tabs" style={{ width: '100%' }}>
            <Tab eventKey="overview" title="Overview"><div className="tab-demo-panel">Overview content</div></Tab>
            <Tab eventKey="details" title="Details"><div className="tab-demo-panel">Details content</div></Tab>
          </Tabs>
        } tips={['Arrow keys move between tabs', 'Only the active tab is in the Tab order', <>Selected state exposed with {code('aria-selected')}</>]} />
        <Cmp index={6} title="Navigation" vis={<nav aria-label="Sample"><div className="mini-nav"><a href="#home" aria-current="page" onClick={noNav}>Home</a><a href="#docs" onClick={noNav}>Docs</a><a href="#about" onClick={noNav}>About</a></div></nav>} tips={[<>{code('<nav>')} landmark with a label</>, <>Current page marked with {code('aria-current')}</>, 'A skip link past repeated navigation']} />
        <Cmp index={7} title="Error message" vis={
          <>
            <Form.Label htmlFor="cErr">Email</Form.Label>
            <Form.Control id="cErr" type="email" value={email} isInvalid={invalid} aria-invalid={invalid} aria-describedby={invalid ? 'cErrMsg' : undefined} autoComplete="off" onChange={(e) => setEmail(e.target.value)} />
            {invalid ? <span className="error show" id="cErrMsg"><Icon name="x" /> Enter an email like name@example.com</span> : null}
            <Button variant="light" className="btn-ghost" style={{ minHeight: 40 }} onClick={() => { const bad = !EMAIL_RE.test(email.trim()); setInvalid(bad); if (bad) document.getElementById('cErr')?.focus(); }}>Validate</Button>
          </>
        } tips={['Message is text, with an icon, not colour alone', <>{code('aria-invalid')} plus {code('aria-describedby')}</>, 'Focus moves to the field']} />
        <Cmp index={8} title="Notification" vis={
          <>
            <Button variant="light" className="btn-ghost" style={{ minHeight: 40 }} onClick={() => { setNotice(''); window.setTimeout(() => setNotice('Settings saved.'), 60); }}>Save</Button>
            <p className="notice" role="status">{notice}</p>
          </>
        } tips={[<>{code('role="status"')} region exists before the message</>, 'Announced without stealing focus', 'Use alerts only for urgent messages']} />
      </Row>
      <Modal show={dlg} onHide={() => setDlg(false)} centered aria-labelledby="dlgTitle">
        <Modal.Header closeButton><Modal.Title id="dlgTitle">Discard changes?</Modal.Title></Modal.Header>
        <Modal.Body>This is a modal dialog. Focus stays inside, Esc closes it, and focus returns to the button that opened it.</Modal.Body>
        <Modal.Footer>
          <Button variant="light" className="btn-ghost" onClick={() => setDlg(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => setDlg(false)}>Discard</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

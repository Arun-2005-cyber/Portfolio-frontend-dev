import { useState } from 'react';
import { Card, Col, Row } from 'react-bootstrap';
import { Reveal } from '../../lib/motion';

const POUR = [
  { t: 'Perceivable', items: ['Image descriptions', 'Text presentation', 'Colour and contrast', 'Content structure'] },
  { t: 'Operable', items: ['Skip to main content', 'Keyboard navigation', 'Focus visibility', 'Interactive controls'] },
  { t: 'Understandable', items: ['Clear labels', 'Consistent interactions', 'Form feedback'] },
  { t: 'Robust', items: ['Semantic HTML', 'Accessible names', 'Appropriate ARIA', 'Assistive technology compatibility'] },
];

const WC = [
  { f: 'Image descriptions', c: '1.1.1 Non-text Content', lvl: 'A', what: 'Images and other non-text content have a text alternative that serves the same purpose.', rel: 'Meaningful illustrations have a short description, and decorative graphics are hidden from assistive technology.', val: 'Turn images off or use a screen reader, and confirm no information is lost.' },
  { f: 'Skip to main content', c: '2.4.1 Bypass Blocks', lvl: 'A', what: 'There is a way to skip blocks of content that repeat on every page.', rel: 'A skip link is the first focusable element and moves focus to the main content.', val: 'Load a page, press Tab then Enter, and check that focus lands in the main content.' },
  { f: 'Headings and structure', c: '1.3.1 Info and Relationships', lvl: 'A', what: 'Structure that is visible on screen is also available in the markup.', rel: 'Headings, lists, landmarks and fieldsets use the matching HTML elements.', val: 'List the headings and landmarks with a screen reader and compare them with the visible page.' },
  { f: 'Text size', c: '1.4.4 Resize Text', lvl: 'AA', what: 'Text can be resized up to 200% without loss of content or functionality.', rel: 'The text-size control and relative units (rem) let text grow while the layout reflows around it.', val: 'Zoom the browser to 200% and use the largest text size, then look for clipped or overlapping text.' },
  { f: 'Line height', c: '1.4.12 Text Spacing', lvl: 'AA', what: 'Content keeps working when users apply their own line, paragraph, letter and word spacing.', rel: 'Medium and Large line-height options, and containers that grow with their text, relate to this criterion.', val: 'Apply increased text spacing (for example with a browser extension) and check that nothing is cut off.' },
  { f: 'Contrast', c: '1.4.3 Contrast (Minimum)', lvl: 'AA', what: 'Text needs enough contrast with its background: 4.5:1 for normal text, 3:1 for large text.', rel: 'Each visual mode needs readable colour pairs. A dark theme alone does not guarantee this.', val: 'Check text and background colours in every mode with a contrast checker or browser DevTools.' },
  { f: 'Colour modes', c: '1.4.1 Use of Color', lvl: 'A', what: 'Colour is not the only way to convey information.', rel: 'Grayscale makes colour-only cues easy to spot. Status badges use a word and icon as well as colour.', val: 'Switch to grayscale and confirm every state can still be told apart.' },
  { f: 'Keyboard navigation', c: '2.1.1 Keyboard', lvl: 'A', what: 'All functionality is available from a keyboard.', rel: 'Native controls, including the settings panel, work with Tab, Enter, Space and arrow keys.', val: 'Complete every flow without a mouse and watch for traps or unreachable controls.' },
  { f: 'Focus', c: '2.4.7 Focus Visible', lvl: 'AA', what: 'Keyboard focus is visible on the control that has it.', rel: 'Focus rings are styled for each mode so the current control is always easy to find.', val: 'Tab through the page in every mode and check the focus indicator stays visible.' },
  { f: 'Semantic components', c: '4.1.2 Name, Role, Value', lvl: 'A', what: 'Every control exposes a name, a role and its current state to assistive technology.', rel: 'Native elements, labels and aria-expanded on the menu button supply these.', val: 'Check controls with a screen reader and the browser accessibility tree.' },
  { f: 'Reflow', c: '1.4.10 Reflow', lvl: 'AA', what: 'Content reflows to a single column at 320 CSS pixels wide without two-directional scrolling.', rel: 'Wrapping layouts and relative units help the UI hold together when text size increases.', val: 'Test at a 320px viewport and at high zoom levels.' },
  { f: 'State announcements', c: '4.1.3 Status Messages', lvl: 'AA', what: 'Status messages can be announced without moving focus.', rel: 'The playground announces its current settings through a status region that already exists in the page.', val: 'Change a setting with a screen reader running and listen for the announcement.' },
  { f: 'Form labels', c: '3.3.2 Labels or Instructions', lvl: 'A', what: 'Inputs have labels or instructions.', rel: 'Visible labels tied to inputs, with hints linked using aria-describedby.', val: 'Check that each field has a visible label and a matching accessible name.' },
  { f: 'Page titles', c: '2.4.2 Page Titled', lvl: 'A', what: 'Each page has a title that describes its topic or purpose.', rel: 'The document title updates on every route change.', val: 'Move between pages and read the browser tab title each time.' },
  { f: 'Focus order', c: '2.4.3 Focus Order', lvl: 'A', what: 'Focus moves in an order that keeps meaning and operation clear.', rel: 'Focus follows the reading order, stays inside open dialogs and returns to the opener.', val: 'Tab through the page and each dialog, and check that the order makes sense.' },
  { f: 'Link purpose', c: '2.4.4 Link Purpose (In Context)', lvl: 'A', what: 'The purpose of each link is clear from its text or its context.', rel: 'Repeated links such as "View code" include the project name for screen readers.', val: 'List all links with a screen reader and check that each one makes sense.' },
  { f: 'Target size', c: '2.5.8 Target Size (Minimum)', lvl: 'AA', what: 'Pointer targets are at least 24 by 24 CSS pixels, with some exceptions.', rel: 'Buttons and option controls are designed taller than that minimum.', val: 'Measure small controls with browser DevTools, especially on narrow screens.' },
  { f: 'Reduced motion', c: '2.3.3 Animation from Interactions', lvl: 'AAA', what: 'Motion triggered by interaction can be turned off unless it is essential.', rel: 'Animations respond to the reduced-motion setting of the operating system.', val: 'Turn on reduced motion and confirm that movement stops or becomes minimal.' },
  { f: 'Page language', c: '3.1.1 Language of Page', lvl: 'A', what: 'The main language of the page is set in the code.', rel: 'The lang attribute on the html element helps screen readers choose the right pronunciation.', val: 'Inspect the html element and confirm that lang matches the content.' },
  { f: 'Error messages', c: '3.3.1 Error Identification', lvl: 'A', what: 'Input errors are identified and described to the user in text.', rel: 'An error message should say what is wrong in words and be linked to its field.', val: 'Submit invalid data and check that the message is visible and announced.' },
];

export default function WcagSection() {
  const [i, setI] = useState(0);
  const w = WC[i];
  return (
    <>
      <div className="prose"><p>WCAG is organised around four principles. They guided decisions while building the UI. This page does not claim WCAG conformance. Conformance needs a proper audit.</p></div>
      <Row xs={1} md={2} xl={4} className="g-3 pour mt-1">
        {POUR.map((p, n) => (
          <Col key={p.t}>
            <Reveal className="h-100" index={n}>
              <Card className="h-100">
                <h3>{p.t}</h3>
                <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </Card>
            </Reveal>
          </Col>
        ))}
      </Row>
      <h3 style={{ marginTop: '2.2rem' }}>Related success criteria</h3>
      <div className="prose"><p style={{ marginTop: '.4rem' }}>Select a feature to see which criterion it relates to. This maps ideas to criteria. It is not a claim that each one is fully met.</p></div>
      <div className="map">
        <ul className="map-list" aria-label="Features and related WCAG criteria">
          {WC.map((x, n) => (
            <li key={x.c}>
              <button type="button" aria-pressed={n === i} onClick={() => setI(n)}>
                <b>{x.f}</b>
                <span>{x.c.split(' ')[0]}</span>
              </button>
            </li>
          ))}
        </ul>
        <Card className="map-detail" aria-live="polite">
          <h3>{w.c}<span className="lvl">Level {w.lvl}</span></h3>
          <p><b>What it asks:</b> {w.what}</p>
          <p><b>How it relates:</b> {w.rel}</p>
          <p><b>Can be validated by:</b> {w.val}</p>
          <p className="note" style={{ marginTop: '.4rem' }}>WCAG principles considered during implementation. Not a conformance claim.</p>
        </Card>
      </div>
    </>
  );
}

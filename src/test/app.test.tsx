import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import ErrorBoundary from '../components/ErrorBoundary';
import PageLoader from '../components/PageLoader';
import { CASE_PATH, RESUME_NAME, RESUME_URL } from '../lib/site';

const renderAt = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('Home', () => {
  it('renders the hero heading, navigation and call-to-action buttons', () => {
    renderAt();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Hi, I.m Arunprakash S\s*— Frontend Developer/);
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download resume/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '/projects');
  });

  it('uses the real social links and a mailto link', () => {
    renderAt();
    expect(screen.getAllByRole('link', { name: 'GitHub profile' })[0]).toHaveAttribute('href', 'https://github.com/Arun-2005-cyber');
    expect(screen.getAllByRole('link', { name: 'LinkedIn profile' })[0]).toHaveAttribute('href', 'https://www.linkedin.com/in/arunprakash-s-a71a42291');
    expect(screen.getAllByRole('link', { name: 'Send an email' })[0]).toHaveAttribute('href', 'mailto:arunprakashsekar2005@gmail.com');
  });

  it.each(['/', '/about'])('shows work experience from the resume at %s', async (path) => {
    renderAt(path);
    const section = await screen.findByRole('region', { name: 'Work experience' });
    expect(within(section).getByRole('heading', { name: 'React Developer' })).toBeInTheDocument();
    expect(section).toHaveTextContent('Clayfin Technologies');
    expect(section).toHaveTextContent('Jan 2026 - Present');
  });

  it('toggles the theme and remembers it', async () => {
    renderAt();
    await userEvent.click(screen.getByRole('button', { name: /switch colour theme/i }));
    expect(document.documentElement).toHaveAttribute('data-bs-theme', 'dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});

describe('Navigation and loading', () => {
  it('lazy-loads another page when a nav link is used', async () => {
    renderAt();
    await userEvent.click(within(screen.getByRole('navigation', { name: 'Primary' })).getByRole('link', { name: 'Skills' }));
    expect(await screen.findByRole('heading', { level: 1, name: /tools i build with/i })).toBeInTheDocument();
  });

  it('shows a 404 page for unknown routes', async () => {
    renderAt('/does-not-exist');
    expect(await screen.findByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/');
  });

  it('PageLoader shows a spinner only after a short delay', () => {
    vi.useFakeTimers();
    render(<PageLoader />);
    expect(screen.queryByText(/Loading page/)).not.toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(screen.getByRole('status')).toHaveTextContent('Loading page...');
    vi.useRealTimers();
  });
});

describe('Error handling', () => {
  function Boom(): never {
    throw new Error('kaboom');
  }
  it('shows a recoverable error message instead of a blank page', async () => {
    render(
      <ErrorBoundary scope="page">
        <Boom />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reload page/i })).toBeInTheDocument();
  });

  it('explains failed page downloads and offers a reload', () => {
    function ChunkFail(): never {
      throw new Error('Failed to fetch dynamically imported module: /assets/About.js');
    }
    render(
      <ErrorBoundary scope="page">
        <ChunkFail />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('This page could not be loaded');
    expect(screen.queryByRole('button', { name: /try again/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reload page/i })).toBeInTheDocument();
  });

  it('shows a toast for unexpected global errors', async () => {
    renderAt();
    act(() => {
      window.dispatchEvent(new ErrorEvent('error', { error: new Error('late failure'), message: 'late failure' }));
    });
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong');
  });

  it('warns visitors who are offline', async () => {
    renderAt();
    act(() => {
      window.dispatchEvent(new Event('offline'));
    });
    expect(await screen.findByText(/you appear to be offline/i)).toBeInTheDocument();
  });
});

describe('Resume', () => {
  it.each([['/', /download resume/i], ['/contact', /download pdf/i]])('opens the PDF in a new tab from %s', async (path, name) => {
    renderAt(path);
    const link = await screen.findByRole('link', { name });
    expect(link).toHaveAttribute('href', RESUME_URL);
    expect(link).toHaveAttribute('target', '_blank');
    expect(Object.keys(import.meta.glob('/public/*.pdf'))).toContain(`/public/${RESUME_NAME}`);
  });
});

describe('Pages', () => {
  it('Skills: selecting a skill shows where it was used', async () => {
    renderAt('/skills');
    await userEvent.click(await screen.findByRole('button', { name: 'Redux' }));
    expect(screen.getByText('Redux is used in:')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'E-Commerce Website' })).toBeInTheDocument();
  });

  it('Projects: the technology filter narrows the list', async () => {
    renderAt('/projects');
    await userEvent.click(await screen.findByRole('button', { name: 'Django' }));
    expect(screen.getByText(/Showing 2 projects$/)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Social Media Application' })).not.toBeInTheDocument();
  });

  it('Projects: every project links to its own repository in a new tab', async () => {
    renderAt('/projects');
    const links = await screen.findAllByRole('link', { name: /view code/i });
    expect(links.map((l) => l.getAttribute('href'))).toEqual([
      'https://github.com/Arun-2005-cyber/Major-Project-1',
      'https://github.com/Arun-2005-cyber/Major-Project-2--Social-media-app-MERN-Stack-',
      'https://github.com/Arun-2005-cyber/Mini-Project-13-Electricity-Board-Applicants-DJNGO',
    ]);
    links.forEach((l) => expect(l).toHaveAttribute('target', '_blank'));
  });

  it('Contact: copies the email and reports success or failure', async () => {
    const user = userEvent.setup();
    renderAt('/contact');
    expect(await screen.findByRole('link', { name: /email me/i })).toHaveAttribute('href', expect.stringContaining('mailto:arunprakashsekar2005@gmail.com'));
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    await user.click(screen.getByRole('button', { name: /copy email address/i }));
    expect(await screen.findByText('Email address copied')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /copy email address/i }));
    expect(await screen.findByText('Could not copy')).toBeInTheDocument();
  });

  it('Case study: playground controls change the sample article', async () => {
    const user = userEvent.setup();
    renderAt(CASE_PATH);
    await screen.findByRole('heading', { level: 1, name: /accessibility-focused react ui/i });
    const form = screen.getByRole('form', { name: /playground controls/i });
    const stage = document.querySelector('.pg-stage') as HTMLElement;
    await user.click(within(form).getByRole('radio', { name: /^A\+\+\+/ }));
    expect(stage.style.getPropertyValue('--pg-scale')).toBe('1.6');
    await user.click(within(form).getByRole('radio', { name: 'Medium' }));
    expect(stage.style.getPropertyValue('--pg-lh')).toBe('1.8');
    await user.click(within(form).getByRole('radio', { name: 'Dark' }));
    expect(stage).toHaveAttribute('data-pg-theme', 'dark');
    await user.click(within(form).getByRole('radio', { name: 'Invert' }));
    expect(stage).toHaveAttribute('data-pg-color', 'invert');
    await user.click(within(form).getByRole('radio', { name: 'Grayscale' }));
    expect(stage).toHaveAttribute('data-pg-color', 'grayscale');
    expect(document.querySelector('.pg-wrap')).not.toHaveClass('mask-on');
    await user.click(within(form).getByRole('radio', { name: 'ON' }));
    expect(document.querySelector('.pg-wrap')).toHaveClass('mask-on');
    expect(within(form).getByRole('status')).toHaveTextContent(/largest.*medium.*dark.*grayscale.*mask on/i);
    await user.click(within(form).getByRole('button', { name: /reset all/i }));
    expect(stage).toHaveAttribute('data-pg-theme', 'light');
  });

  it('Case study: skip link demo moves focus to the sample content', async () => {
    const user = userEvent.setup();
    renderAt(CASE_PATH);
    await user.click(await screen.findByRole('button', { name: 'Skip to main content' }));
    expect(screen.getByRole('group', { name: 'Sample main content' })).toHaveFocus();
  });

  it('Case study: image demo falls back to the description', async () => {
    const user = userEvent.setup();
    renderAt(CASE_PATH);
    expect(await screen.findByRole('img', { name: /sales bar chart/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Image missing' }));
    expect(screen.queryByRole('img', { name: /sales bar chart/i })).not.toBeInTheDocument();
    expect(document.querySelectorAll('.img-missing')[1]).toHaveTextContent(/sales bar chart/i);
  });

  it('Case study: menu demo exposes expanded and collapsed state', async () => {
    const user = userEvent.setup();
    renderAt(CASE_PATH);
    const menu = await screen.findByRole('button', { name: 'Menu' });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    await user.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
  });
});

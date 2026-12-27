export const EMAIL = 'arunprakashsekar2005@gmail.com';
export const MAILTO = `mailto:${EMAIL}`;
export const MAILTO_HELLO = `${MAILTO}?subject=${encodeURIComponent('Hello Arunprakash')}`;
export const LINKS = {
  github: 'https://github.com/Arun-2005-cyber',
  linkedin: 'https://www.linkedin.com/in/arunprakash-s-a71a42291',
} as const;
export const RESUME_NAME = 'Arunprakash_S_frontend__Developer.pdf';
export const RESUME_URL = `${import.meta.env.BASE_URL}${RESUME_NAME}`;
export const CASE_PATH = '/case-study/accessibility';
export const SITE_TITLE = 'Arunprakash S - Frontend Developer';

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
] as const;

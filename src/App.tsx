import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import GlobalErrors from './components/GlobalErrors';
import Layout from './components/Layout';
import { ToastProvider } from './components/Toasts';
import { MotionRoot } from './lib/motion';
import { loaders } from './lib/routes';
import { CASE_PATH } from './lib/site';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// Everything except Home is split into its own chunk and prefetched when the browser is idle
const About = lazy(loaders['/about']);
const Skills = lazy(loaders['/skills']);
const Projects = lazy(loaders['/projects']);
const Contact = lazy(loaders['/contact']);
const CaseStudy = lazy(loaders[CASE_PATH]);

export default function App() {
  return (
    <ErrorBoundary scope="app">
      <MotionRoot>
        <ToastProvider>
          <GlobalErrors />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="skills" element={<Skills />} />
              <Route path="projects" element={<Projects />} />
              <Route path="contact" element={<Contact />} />
              <Route path="case-study/accessibility" element={<CaseStudy />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </ToastProvider>
      </MotionRoot>
    </ErrorBoundary>
  );
}

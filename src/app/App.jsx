import { Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import AppRoutes from './router.jsx';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import PageTransition from '../components/layout/PageTransition.jsx';
import DemoBanner from '../components/ui/DemoBanner.jsx';
import ErrorBoundary from '../components/ui/ErrorBoundary.jsx';

/** After the old page has faded out: reset scroll and move focus to the new content (for screen readers). */
function onPageSwapped() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.getElementById('main')?.focus({ preventScroll: true });
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <DemoBanner />
      <Header />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <AnimatePresence mode="wait" onExitComplete={onPageSwapped}>
            <PageTransition key={pathname}>
              <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
                <AppRoutes />
              </Suspense>
            </PageTransition>
          </AnimatePresence>
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}

import { useScrollMotion } from './lib/useScrollMotion';
import { useLayoutEffect } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BelowFold from './components/BelowFold';
export default function App() {
  useScrollMotion();
  // The browser may resolve the fragment before React mounts the sections.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);
  return (
    <ErrorBoundary>
      <Navbar />
      <main id="home" tabIndex={-1}>
        <Hero />
        <BelowFold />
      </main>
    </ErrorBoundary>
  );
}

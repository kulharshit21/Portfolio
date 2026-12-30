import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BelowFold from './components/BelowFold';
export default function App() {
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

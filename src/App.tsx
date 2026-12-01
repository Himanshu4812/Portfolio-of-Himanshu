import { lazy, Suspense } from 'react';
import CustomCursor from './components/CustomCursor';
import EasterEgg from './components/EasterEgg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';

const TechStack = lazy(() => import('./components/TechStack'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  return (
    <div className="relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded focus:bg-neon-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-bold focus:text-black"
      >
        Skip to content
      </a>
      <CustomCursor />
      <EasterEgg />
      <Navbar />
      
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Suspense
          fallback={
            <div className="py-20 text-center font-mono text-sm text-gray-500">Loading…</div>
          }
        >
          <TechStack />
          <Projects />
          <Experience />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductDemo } from './components/ProductDemo';
import { ArchitectureSection } from './components/ArchitectureSection';
import { MetricsDashboard } from './components/MetricsDashboard';
import { CodePlayground } from './components/CodePlayground';
import { DecisionsSection } from './components/DecisionsSection';
import { EasterEggModal } from './components/EasterEggModal';
import { Footer } from './components/Footer';

export function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  // Handle URL hash routing (#sandbox, #architecture, #metrics, #api, #decisions)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (['home', 'sandbox', 'architecture', 'metrics', 'api', 'decisions'].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Global Keyboard Listener for Konami Code and ~ key
  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let sequence: string[] = [];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        return;
      }

      sequence.push(e.key);
      if (sequence.length > konamiCode.length) {
        sequence.shift();
      }
      if (JSON.stringify(sequence.map((k) => k.toLowerCase())) === JSON.stringify(konamiCode.map((k) => k.toLowerCase()))) {
        setIsTerminalOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 flex flex-col justify-between">
      
      <div>
        {/* Sticky Navbar */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onOpenTerminal={() => setIsTerminalOpen(true)}
          activePage={currentPage}
          onSelectPage={navigateToPage}
        />

        {/* Sole Dedicated Views */}
        <main>
          {currentPage === 'home' && (
            <Hero
              onNavigate={navigateToPage}
              onOpenTerminal={() => setIsTerminalOpen(true)}
            />
          )}

          {currentPage === 'sandbox' && (
            <ProductDemo onNavigateHome={() => navigateToPage('home')} />
          )}

          {currentPage === 'architecture' && (
            <ArchitectureSection onNavigateHome={() => navigateToPage('home')} />
          )}

          {currentPage === 'metrics' && (
            <MetricsDashboard onNavigateHome={() => navigateToPage('home')} />
          )}

          {currentPage === 'api' && (
            <CodePlayground onNavigateHome={() => navigateToPage('home')} />
          )}

          {currentPage === 'decisions' && (
            <DecisionsSection onNavigateHome={() => navigateToPage('home')} />
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Retro Debug Terminal Easter Egg Modal */}
      <EasterEggModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

    </div>
  );
}

export default App;

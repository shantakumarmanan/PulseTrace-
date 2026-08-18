import React, { useState } from 'react';
import { Sun, Moon, Terminal, Menu, X, Cpu } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenTerminal: () => void;
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenTerminal,
  activePage,
  onSelectPage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'sandbox', label: 'Workbench Tool' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'metrics', label: 'Telemetry & Metrics' },
    { id: 'api', label: 'Developer SDK' },
    { id: 'decisions', label: 'DECISIONS.md' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Home Link */}
        <button
          onClick={() => onSelectPage('home')}
          className="flex items-center space-x-3 text-left focus:outline-none"
        >
          <div className="w-9 h-9 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white flex items-center justify-center font-bold text-lg">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                Pulse<span className="text-indigo-600 dark:text-indigo-400">Trace</span>
              </span>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Multi-Page App
              </span>
            </div>
          </div>
        </button>

        {/* Desktop Multi-Page Navigation Tabs */}
        <nav className="hidden lg:flex items-center space-x-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onSelectPage(link.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activePage === link.id
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Status Badge */}
          <div className="hidden sm:flex items-center space-x-2 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Live Engine
            </span>
          </div>

          {/* Terminal Trigger */}
          <button
            onClick={onOpenTerminal}
            title="Launch Terminal (~ or Konami Code)"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <Terminal className="w-4 h-4" />
          </button>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Switch to Simple Light Mode' : 'Switch to Simple Dark Mode'}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Mobile Drawer Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-2 pb-4 space-y-2 bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onSelectPage(link.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activePage === link.id
                  ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

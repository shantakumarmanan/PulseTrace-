import React from 'react';
import { Cpu, ShieldCheck, Terminal } from 'lucide-react';

interface FooterProps {
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal }) => {
  return (
    <footer className="bg-[#FAFAFC] dark:bg-[#0F172A] border-t border-slate-200/80 dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white flex items-center justify-center font-bold text-base shadow-sm">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                Pulse<span className="text-indigo-600 dark:text-indigo-400">Trace</span>
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">
                — Acdyon Snow 80% Challenge
              </span>
            </div>
          </div>

          {/* Ethics Note */}
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Scope Guardrail Compliant — Low-Risk Public Feeds & Sandbox Only</span>
          </div>

          {/* Easter egg trigger hint */}
          <button
            onClick={onOpenTerminal}
            className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Press ~ or Konami Code</span>
          </button>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <p>© 2026 PulseTrace Engineering. Built for Acdyon Technologies.</p>
          <p className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
            "Build It Like You Mean It"
          </p>
        </div>

      </div>
    </footer>
  );
};

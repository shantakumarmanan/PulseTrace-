import React from 'react';
import { ArrowRight, ShieldCheck, Zap, RefreshCw, Lock, Sparkles, Layers } from 'lucide-react';
import { PageId } from '../types';

interface HeroProps {
  onNavigate: (page: PageId) => void;
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenTerminal }) => {
  return (
    <section className="bg-white dark:bg-[#0F172A] py-16 md:py-24 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Simple Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Acdyon Challenge — Multi-Page Routing Architecture</span>
        </div>

        {/* Clean Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Resilient Data Ingestion & API Telemetry Platform
        </h1>

        {/* Clean Subtext */}
        <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          PulseTrace provides dedicated tools to test custom endpoints, simulate markup drift, inspect bot fingerprints, and review architecture decisions.
        </p>

        {/* Dedicated Navigation CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('sandbox')}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors flex items-center gap-2 shadow-sm"
          >
            <span>Open Workbench Tool</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigate('architecture')}
            className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <span>System Architecture</span>
          </button>

          <button
            onClick={() => onNavigate('metrics')}
            className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <span>Telemetry & Benchmarks</span>
          </button>

          <button
            onClick={onOpenTerminal}
            className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs border border-slate-200 dark:border-slate-700 flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5 text-indigo-600" />
            <span>Debug Console (~)</span>
          </button>
        </div>

        {/* Dedicated Page Feature Launcher Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto text-left">
          
          <div 
            onClick={() => onNavigate('sandbox')}
            className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 cursor-pointer transition-all"
          >
            <Zap className="w-5 h-5 text-indigo-600 mb-2" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">1. Ingestion Workbench</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Dedicated page for URL testing, jitter sliders & payload exports.</p>
          </div>

          <div 
            onClick={() => onNavigate('architecture')}
            className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 cursor-pointer transition-all"
          >
            <RefreshCw className="w-5 h-5 text-indigo-600 mb-2" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">2. System Architecture</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Dedicated page for bot detection surface & schema AST repair rules.</p>
          </div>

          <div 
            onClick={() => onNavigate('metrics')}
            className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 cursor-pointer transition-all"
          >
            <ShieldCheck className="w-5 h-5 text-indigo-600 mb-2" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">3. Telemetry & Metrics</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Dedicated page for browser session stats & live benchmark suites.</p>
          </div>

          <div 
            onClick={() => onNavigate('decisions')}
            className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 cursor-pointer transition-all"
          >
            <Layers className="w-5 h-5 text-indigo-600 mb-2" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">4. DECISIONS.md Document</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Dedicated page for reading technical rationale & challenge questions.</p>
          </div>

        </div>

      </div>
    </section>
  );
};

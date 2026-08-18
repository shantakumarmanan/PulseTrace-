import React from 'react';
import { Eye, ShieldAlert, Cpu, Scale, CheckCircle2, ArrowLeft } from 'lucide-react';

interface ArchitectureSectionProps {
  onNavigateHome?: () => void;
}

export const ArchitectureSection: React.FC<ArchitectureSectionProps> = ({ onNavigateHome }) => {
  const pillars = [
    {
      icon: <Eye className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: '1. Detection Surface Suppression',
      summary: 'What gives automated clients away & how we mask them.',
      points: [
        'Headless Browser Fingerprints (navigator.webdriver, CDP overrides)',
        'TLS Handshake & JA3 Cipher Suite Order Matching',
        'Strict Header Order & Capitalization Rules',
        'Request Jitter & Pacing Jitter (<200ms pattern triggers IP block)',
      ],
    },
    {
      icon: <Cpu className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: '2. Ingestion & Pacing Strategy',
      summary: 'Staying under the radar while maintaining high velocity.',
      points: [
        'Exponential Backoff with Random Gaussian Delay',
        'Session Cookie Isolation & Token Rotation',
        'Residential IP Proxy Pool Failover on HTTP 429',
        'Low-Risk Public RSS & API Endpoint Prioritization',
      ],
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: '3. AST Schema Self-Healing',
      summary: 'Preventing silent pipeline failures when markup updates.',
      points: [
        'AST Relative DOM Tree Fallbacks (No brittle class names)',
        'JSON-LD & OpenGraph Microdata Fallback Parsers',
        'Payload Schema Validation & Automated Alert Spikes',
        'Circuit Breaker Pattern on Zero-Length Payload Responses',
      ],
    },
    {
      icon: <Scale className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: '4. Ethical Scope Guardrail',
      summary: 'Where technical capability meets engineering responsibility.',
      points: [
        'Respect robots.txt and Crawl-Delay Directives',
        'Never attempt credentialed account scraping on target platforms',
        'Strict focus on public listings, public RSS, and sanctioned APIs',
        'Rate limit cap to prevent target server degradation',
      ],
    },
  ];

  return (
    <div className="bg-white dark:bg-[#0F172A] min-h-screen py-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {onNavigateHome && (
              <button
                onClick={onNavigateHome}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </button>
            )}
            <span className="text-xs text-slate-400">/ Sole Dedicated Page /</span>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">System Architecture</span>
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-14">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            System Architecture & Resilience Design
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Comprehensive breakdown of bot detection surfaces, request pacing, AST schema shifts, and legal boundary enforcement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow transition-shadow"
            >
              <div className="flex items-center space-x-4 mb-5">
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {pillar.summary}
                  </p>
                </div>
              </div>

              <ul className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 mr-2.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

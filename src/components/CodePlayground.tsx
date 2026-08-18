import React, { useState } from 'react';
import { Copy, Check, Code2, ArrowLeft } from 'lucide-react';

interface CodePlaygroundProps {
  onNavigateHome?: () => void;
}

export const CodePlayground: React.FC<CodePlaygroundProps> = ({ onNavigateHome }) => {
  const [activeTab, setActiveTab] = useState<'curl' | 'typescript' | 'python'>('typescript');
  const [copied, setCopied] = useState(false);

  const snippets = {
    curl: `curl -X POST https://api.pulsetrace.acdyon.dev/v1/ingest \\
  -H "Authorization: Bearer pt_live_9f82a10b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "source_url": "https://hacker-news.firebaseio.com/v0/jobstories.json",
    "jitter_ms": 450,
    "strategy": "adaptive-jitter",
    "schema_fallback": true
  }'`,
    typescript: `import { PulseTraceClient } from '@acdyon/pulsetrace';

const client = new PulseTraceClient({
  apiKey: process.env.PULSETRACE_API_KEY,
  defaultJitterMs: 450,
  resilienceMode: 'strict-honest',
});

// Trigger resilient feed ingestion
const response = await client.ingestFeed({
  url: 'https://hacker-news.firebaseio.com/v0/jobstories.json',
  strategy: 'adaptive-jitter',
  onSchemaDrift: (repairLog) => {
    console.warn('DOM schema drifted, AST fallback applied:', repairLog);
  },
});

console.log('Ingested Listings:', response.listings);`,
    python: `from pulsetrace import PulseTraceClient

client = PulseTraceClient(
    api_key="pt_live_9f82a10b",
    jitter_ms=450,
    strategy="adaptive-jitter"
)

# Fetch data with automatic TLS cipher spoofing and fallback
result = client.ingest_feed(
    url="https://hacker-news.firebaseio.com/v0/jobstories.json",
    fallback_on_block=True
)

print(f"Ingested {len(result.listings)} items with latency {result.latency_ms}ms")`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Developer SDK</span>
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 border border-indigo-200 dark:border-indigo-800">
            <Code2 className="w-4 h-4" /> Developer SDK Integration
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            One Line to Resilience
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Integrate PulseTrace into your Node.js, Python, or cURL data pipelines in under 2 minutes.
          </p>
        </div>

        {/* Code Block Shell */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl">
          
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveTab('typescript')}
                className={`px-3 py-1 rounded-md text-xs font-mono font-bold transition-all ${
                  activeTab === 'typescript'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                TypeScript / Node
              </button>

              <button
                onClick={() => setActiveTab('python')}
                className={`px-3 py-1 rounded-md text-xs font-mono font-bold transition-all ${
                  activeTab === 'python'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Python 3.11+
              </button>

              <button
                onClick={() => setActiveTab('curl')}
                className={`px-3 py-1 rounded-md text-xs font-mono font-bold transition-all ${
                  activeTab === 'curl'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                cURL
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-all flex items-center gap-1.5 border border-slate-700"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <div className="p-6 font-mono text-xs sm:text-sm text-slate-100 overflow-x-auto leading-relaxed">
            <pre>{snippets[activeTab]}</pre>
          </div>

        </div>

      </div>
    </div>
  );
};

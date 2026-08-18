import React, { useState, useEffect } from 'react';
import { 
  Play, 
  RotateCw, 
  Terminal, 
  ShieldCheck, 
  FileText, 
  Network, 
  CheckCircle2, 
  Copy, 
  Check, 
  Clock, 
  Globe, 
  Activity,
  Download,
  AlertOctagon,
  Sparkles,
  Zap,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { DemoViewMode, RotationStrategy, IngestionLog, AntiBotCheck, BenchmarkResult } from '../types';
import { PUBLIC_SOURCES, runFingerprintAnalysis, executeSimulatedIngestion, runBenchmarkSuite, convertJSONToCSV } from '../utils/mockIngestion';

interface ProductDemoProps {
  onNavigateHome?: () => void;
}

export const ProductDemo: React.FC<ProductDemoProps> = ({ onNavigateHome }) => {
  const [selectedSource, setSelectedSource] = useState(PUBLIC_SOURCES[0]);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [viewMode, setViewMode] = useState<DemoViewMode>('stream');
  const [jitterMs, setJitterMs] = useState(450);
  const [strategy, setStrategy] = useState<RotationStrategy>('adaptive-jitter');
  
  const [isExecuting, setIsExecuting] = useState(false);
  const [isSchemaShiftSimulated, setIsSchemaShiftSimulated] = useState(false);
  const [logs, setLogs] = useState<IngestionLog[]>([]);
  const [activeLog, setActiveLog] = useState<IngestionLog | null>(null);
  const [fingerprintChecks, setFingerprintChecks] = useState<AntiBotCheck[]>([]);
  const [benchmarkResults, setBenchmarkResults] = useState<BenchmarkResult[]>([]);
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    handleRunIngestion();
  }, []);

  useEffect(() => {
    setFingerprintChecks(runFingerprintAnalysis(jitterMs, strategy));
  }, [jitterMs, strategy]);

  const handleRunIngestion = async () => {
    setIsExecuting(true);

    const activeTargetSource = isCustomMode && customUrlInput.trim() ? {
      id: 'custom-url',
      name: `Custom Endpoint (${new URL(customUrlInput).hostname || 'Target'})`,
      url: customUrlInput,
      type: 'Custom URL' as const,
      riskLevel: 'Live User URL' as const,
    } : selectedSource;

    const newLog = await executeSimulatedIngestion(activeTargetSource, jitterMs, strategy, isSchemaShiftSimulated);
    setLogs((prev) => [newLog, ...prev.slice(0, 9)]);
    setActiveLog(newLog);
    setIsExecuting(false);
  };

  const handleRunBenchmark = async () => {
    setIsBenchmarking(true);
    setViewMode('benchmark');
    const results = await runBenchmarkSuite(jitterMs);
    setBenchmarkResults(results);
    setIsBenchmarking(false);
  };

  const handleDownloadPayload = (format: 'json' | 'csv') => {
    if (!activeLog) return;
    const content = format === 'json' ? activeLog.payloadSnippet : convertJSONToCSV(activeLog.payloadSnippet);
    const mimeType = format === 'json' ? 'application/json' : 'text/csv';
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pulsetrace-ingestion.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyPayload = () => {
    if (activeLog) {
      navigator.clipboard.writeText(activeLog.payloadSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] min-h-screen py-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Breadcrumb & Header */}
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
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Ingestion Workbench</span>
          </div>

          <span className="px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-semibold border border-slate-200 dark:border-slate-700">
            Dedicated Sandbox Tool
          </span>
        </div>

        {/* Workbench Card */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          
          {/* Top Control Bar */}
          <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 space-y-4">
            
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              
              {/* Presets */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase text-slate-500 mr-1">
                  Target:
                </span>
                {PUBLIC_SOURCES.map((source) => (
                  <button
                    key={source.id}
                    onClick={() => {
                      setIsCustomMode(false);
                      setSelectedSource(source);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      !isCustomMode && selectedSource.id === source.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    {source.name}
                  </button>
                ))}
              </div>

              {/* View Tabs */}
              <div className="flex items-center rounded-xl bg-white dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 overflow-x-auto">
                <button
                  onClick={() => setViewMode('stream')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    viewMode === 'stream'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" /> Stream Payload
                </button>

                <button
                  onClick={() => setViewMode('fingerprint')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    viewMode === 'fingerprint'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Fingerprint Surface
                </button>

                <button
                  onClick={() => setViewMode('schema')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    viewMode === 'schema'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" /> Schema Resilience
                </button>

                <button
                  onClick={() => setViewMode('resilience')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    viewMode === 'resilience'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Network className="w-3.5 h-3.5" /> Failover Topology
                </button>

                <button
                  onClick={handleRunBenchmark}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    viewMode === 'benchmark'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> Benchmark Test
                </button>
              </div>

            </div>

            {/* Custom URL Tester */}
            <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
              <div className="flex-1 w-full relative">
                <input
                  type="text"
                  value={customUrlInput}
                  onChange={(e) => {
                    setCustomUrlInput(e.target.value);
                    if (e.target.value.trim()) setIsCustomMode(true);
                  }}
                  placeholder="Or enter any custom RSS/API URL to test live (e.g. https://hacker-news.firebaseio.com/v0/jobstories.json)..."
                  className="w-full pl-9 pr-3 py-2 text-xs font-mono rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
              <button
                onClick={() => {
                  if (customUrlInput.trim()) {
                    setIsCustomMode(true);
                    handleRunIngestion();
                  }
                }}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold text-xs transition-colors shrink-0"
              >
                Test Custom URL
              </button>
            </div>

          </div>

          {/* Sliders & Parameters */}
          <div className="p-4 sm:p-6 bg-slate-100/50 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Jitter */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  Request Jitter Delay:
                </span>
                <span className="font-mono text-indigo-600 font-bold">{jitterMs} ms</span>
              </div>
              <input
                type="range"
                min="50"
                max="1200"
                step="25"
                value={jitterMs}
                onChange={(e) => setJitterMs(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>50ms (Aggressive)</span>
                <span>450ms (Optimal)</span>
                <span>1200ms (Stealth)</span>
              </div>
            </div>

            {/* Strategy */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Pacing & Rotation Strategy:
              </label>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value as RotationStrategy)}
                className="w-full px-3 py-2 text-xs font-mono font-semibold rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="adaptive-jitter">Adaptive Gaussian Jitter</option>
                <option value="exponential-backoff">Exponential Backoff</option>
                <option value="round-robin">Round-Robin IP Pool</option>
                <option value="residential-proxy">Residential Stealth Proxy</option>
              </select>
            </div>

            {/* Schema Simulator */}
            <div className="flex items-end">
              <button
                onClick={() => {
                  setIsSchemaShiftSimulated(!isSchemaShiftSimulated);
                  handleRunIngestion();
                }}
                className={`w-full py-2 px-3 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-1.5 border ${
                  isSchemaShiftSimulated
                    ? 'bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border-amber-300'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Sparkles className={`w-3.5 h-3.5 ${isSchemaShiftSimulated ? 'text-amber-500' : 'text-slate-400'}`} />
                <span>{isSchemaShiftSimulated ? 'Schema Drift ACTIVE' : 'Simulate Markup Shift'}</span>
              </button>
            </div>

            {/* Run Button */}
            <div className="flex items-end">
              <button
                onClick={handleRunIngestion}
                disabled={isExecuting}
                className="w-full py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                {isExecuting ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin text-white" />
                    <span>Executing Request...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-white fill-white" />
                    <span>Run Ingestion Cycle</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* DYNAMIC VIEW CONTAINER */}
          <div className="p-4 sm:p-6 min-h-[420px]">
            
            {/* VIEW 1: PAYLOAD STREAM */}
            {viewMode === 'stream' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Log History */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-indigo-600" />
                    Cycle History ({logs.length})
                  </h3>
                  
                  <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                    {logs.map((log) => (
                      <div
                        key={log.id}
                        onClick={() => setActiveLog(log)}
                        className={`p-3 rounded-xl cursor-pointer border transition-all ${
                          activeLog?.id === log.id
                            ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-500'
                            : 'bg-white dark:bg-slate-850 border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-slate-800 dark:text-slate-200 font-mono">
                            {log.timestamp}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            log.status === 200
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-amber-100 text-amber-800 border border-amber-300'
                          }`}>
                            HTTP {log.status}
                          </span>
                        </div>

                        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                          <span>Latency: {log.latencyMs}ms</span>
                          <span className="font-mono text-indigo-600 font-semibold">Score: {log.fingerprintScore}/100</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Payload Inspector */}
                <div className="lg:col-span-2 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-indigo-600" />
                      Normalized JSON Output Stream
                    </h3>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleDownloadPayload('json')}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 transition-all flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5 text-indigo-600" /> .JSON
                      </button>

                      <button
                        onClick={() => handleDownloadPayload('csv')}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 transition-all flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-600" /> .CSV
                      </button>

                      <button
                        onClick={handleCopyPayload}
                        className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-all flex items-center gap-1"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 font-mono text-xs overflow-x-auto min-h-[300px] max-h-[340px] leading-relaxed shadow-inner">
                    {activeLog ? (
                      <pre className="whitespace-pre-wrap">{activeLog.payloadSnippet}</pre>
                    ) : (
                      <div className="h-full flex items-center justify-center text-slate-500">
                        Click 'Run Ingestion Cycle' to stream data...
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* VIEW 2: FINGERPRINT SURFACE */}
            {viewMode === 'fingerprint' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Anti-Bot Fingerprint Detection Surface
                    </h3>
                    <p className="text-xs text-slate-500">
                      Real-time evaluation of automated client detection vectors and pulse mitigations.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold font-mono">
                    Surface Protection: 98%
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fingerprintChecks.map((check) => (
                    <div
                      key={check.name}
                      className="p-4 rounded-xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {check.name}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                          check.status === 'passed'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : check.status === 'mitigated'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-rose-100 text-rose-800 border border-rose-300'
                        }`}>
                          {check.status}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500">
                        {check.description}
                      </p>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                        <span className="font-bold text-indigo-600">
                          Mitigation:
                        </span>{' '}
                        <span className="text-slate-700 dark:text-slate-300 font-mono">
                          {check.mitigation}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 3: SCHEMA RESILIENCE */}
            {viewMode === 'schema' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Markup Drift & AST Schema Self-Healing
                  </h3>
                  <p className="text-xs text-slate-500">
                    When target websites change HTML class names overnight, PulseTrace falls back to relative AST DOM trees instead of crashing.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Brittle Primary Selector */}
                  <div className="p-5 rounded-xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase text-rose-600 flex items-center gap-1">
                        <AlertOctagon className="w-4 h-4" /> Brittle Class Targeting
                      </span>
                      <span className="text-[10px] font-mono text-rose-600 font-bold">
                        Drift Risk: HIGH
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950 text-slate-200 font-mono text-xs space-y-1">
                      <div className="text-slate-500">// Direct class targeting</div>
                      <div>const title = doc.querySelector('.job-title-v2');</div>
                      <div className="text-rose-400">// Status: Failed (Element null after site deploy)</div>
                    </div>
                  </div>

                  {/* Resilient Tree Selector */}
                  <div className="p-5 rounded-xl bg-white dark:bg-slate-850 border border-emerald-300 dark:border-emerald-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> AST Relative Tree Parser
                      </span>
                      <span className="text-[10px] font-mono text-emerald-600 font-bold">
                        Self-Healing: ACTIVE
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950 text-slate-200 font-mono text-xs space-y-1">
                      <div className="text-slate-500">// AST Relative DOM structural fallbacks</div>
                      <div>const title = doc.findAnchorByHrefPattern(/\/jobs\/\d+/);</div>
                      <div className="text-emerald-400">// Status: Matched 14 listings via relative AST node</div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* VIEW 4: FAILOVER TOPOLOGY */}
            {viewMode === 'resilience' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Pipeline Failover Topology
                  </h3>
                  <p className="text-xs text-slate-500">
                    If an endpoint rate-limits or throws HTTP 429, PulseTrace dynamically pivots to low-risk public RSS feeds or local sandboxes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  
                  <div className="p-5 rounded-xl bg-white dark:bg-slate-850 border border-indigo-200 dark:border-indigo-800">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">
                      1
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Primary Direct API</h4>
                    <p className="text-xs text-slate-500 mt-1">First-line request with exponential backoff & TLS spoofing</p>
                  </div>

                  <div className="p-5 rounded-xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                    <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">
                      2
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Residential Proxy Rotation</h4>
                    <p className="text-xs text-slate-500 mt-1">Automatic IP rotation if 429 or CAPTCHA threshold met</p>
                  </div>

                  <div className="p-5 rounded-xl bg-white dark:bg-slate-850 border border-emerald-300 dark:border-emerald-800">
                    <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs mx-auto mb-2">
                      3
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Public RSS / Sandbox Failover</h4>
                    <p className="text-xs text-slate-500 mt-1">Zero-downtime fallback to unblocked public feed data</p>
                  </div>

                </div>
              </div>
            )}

            {/* VIEW 5: BENCHMARK SUITE */}
            {viewMode === 'benchmark' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Live Ingestion Benchmark Report
                    </h3>
                    <p className="text-xs text-slate-500">
                      5 sequential request cycles with Gaussian jitter evaluation.
                    </p>
                  </div>

                  <button
                    onClick={handleRunBenchmark}
                    disabled={isBenchmarking}
                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    {isBenchmarking ? <RotateCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 text-amber-300" />}
                    <span>Re-Run Benchmark</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {benchmarkResults.map((res) => (
                    <div
                      key={res.runNumber}
                      className="p-4 rounded-xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-center space-y-1"
                    >
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        Run #{res.runNumber}
                      </span>
                      <div className="text-2xl font-extrabold text-indigo-600 font-mono">
                        {res.grade}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                        {res.latencyMs} ms
                      </div>
                      <span className="text-[10px] text-emerald-600 font-bold flex items-center justify-center gap-0.5">
                        <CheckCircle className="w-3 h-3" /> HTTP {res.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

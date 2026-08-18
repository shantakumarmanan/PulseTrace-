export type PageId = 'home' | 'sandbox' | 'architecture' | 'metrics' | 'api' | 'decisions';

export type DemoViewMode = 'stream' | 'fingerprint' | 'schema' | 'resilience' | 'benchmark';

export type RotationStrategy = 'adaptive-jitter' | 'exponential-backoff' | 'round-robin' | 'residential-proxy';

export interface IngestionSource {
  id: string;
  name: string;
  url: string;
  type: 'Public RSS' | 'REST API' | 'HTML Sandbox' | 'Custom URL';
  riskLevel: 'Low (Public)' | 'Low (Sandbox)' | 'Controlled API' | 'Live User URL';
}

export interface IngestionLog {
  id: string;
  timestamp: string;
  source: string;
  status: number;
  statusText: string;
  latencyMs: number;
  ipRotated: boolean;
  fingerprintScore: number;
  headersUsed: Record<string, string>;
  payloadSnippet: string;
  schemaDriftDetected: boolean;
}

export interface AntiBotCheck {
  name: string;
  description: string;
  status: 'passed' | 'warning' | 'mitigated';
  detail: string;
  mitigation: string;
}

export interface BenchmarkResult {
  runNumber: number;
  jitterMs: number;
  latencyMs: number;
  status: number;
  grade: 'A+' | 'A' | 'B' | 'C';
}

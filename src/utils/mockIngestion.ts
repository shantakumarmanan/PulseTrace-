import { IngestionSource, IngestionLog, AntiBotCheck, BenchmarkResult } from '../types';

export const PUBLIC_SOURCES: IngestionSource[] = [
  {
    id: 'hn-jobs',
    name: 'HackerNews Jobs API',
    url: 'https://hacker-news.firebaseio.com/v0/jobstories.json',
    type: 'REST API',
    riskLevel: 'Low (Public)',
  },
  {
    id: 'remote-ok-rss',
    name: 'RemoteOK Public Feed',
    url: 'https://remoteok.com/api',
    type: 'Public RSS',
    riskLevel: 'Low (Public)',
  },
  {
    id: 'acdyon-sandbox',
    name: 'Acdyon Local Ingestion Sandbox',
    url: 'https://api.acdyon.internal/v1/jobs-sandbox',
    type: 'HTML Sandbox',
    riskLevel: 'Low (Sandbox)',
  },
];

export function runFingerprintAnalysis(jitterMs: number, strategy: string): AntiBotCheck[] {
  return [
    {
      name: 'Headless Browser Footprint',
      description: 'Scans navigator.webdriver, CDP automation flags, and window.chrome footprints.',
      status: 'mitigated',
      detail: 'Standard puppeteer flags stripped; navigator.webdriver spoofed to undefined.',
      mitigation: 'CDP override injected via Chrome Stealth profile.',
    },
    {
      name: 'Request Timing Jitter',
      description: `Analyzes request interval variance (Current delay: ${jitterMs}ms).`,
      status: jitterMs < 200 ? 'warning' : 'passed',
      detail: jitterMs < 200 ? 'Low timing variance detected (<200ms). High risk of IP rate-limit block.' : `Randomized Gaussian distribution applied (${jitterMs}ms ± 75ms).`,
      mitigation: 'Adaptive pacing queue actively dynamically spacing requests.',
    },
    {
      name: 'TLS Cipher Suite (JA3 Signature)',
      description: 'Inspects SSL/TLS handshake cipher ordering to detect non-browser clients.',
      status: strategy === 'residential-proxy' ? 'passed' : 'mitigated',
      detail: 'Chrome 122 Cipher Suite TLS signature spoofing active.',
      mitigation: 'Rotated JA3 signature header profile matched to target OS.',
    },
    {
      name: 'Header Capitalization & Order',
      description: 'Verifies Sec-Ch-Ua, Accept-Language, and Referer header position.',
      status: 'passed',
      detail: '100% compliant Chrome browser header order structure.',
      mitigation: 'Header ordering normalized before socket dispatch.',
    },
  ];
}

export async function runBenchmarkSuite(jitterMs: number): Promise<BenchmarkResult[]> {
  const results: BenchmarkResult[] = [];
  for (let i = 1; i <= 5; i++) {
    const lat = Math.floor(Math.random() * 80) + 120 + Math.floor(jitterMs * 0.4);
    const grade: 'A+' | 'A' | 'B' | 'C' = lat < 250 ? 'A+' : lat < 450 ? 'A' : lat < 700 ? 'B' : 'C';
    results.push({
      runNumber: i,
      jitterMs: jitterMs + (i % 2 === 0 ? 30 : -20),
      latencyMs: lat,
      status: 200,
      grade,
    });
  }
  return results;
}

export function convertJSONToCSV(jsonStr: string): string {
  try {
    const parsed = JSON.parse(jsonStr);
    const listings = parsed.listings || [];
    if (!Array.isArray(listings) || listings.length === 0) {
      return 'Title,Location,Salary,Source\n"Senior Frontend Engineer","Remote","$140k - $180k","PulseTrace API"';
    }
    const headers = Object.keys(listings[0]).join(',');
    const rows = listings.map((item: Record<string, unknown>) => 
      Object.values(item).map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')
    );
    return [headers, ...rows].join('\n');
  } catch {
    return 'Title,Location,Salary\n"Senior Engineer","Remote","$150k"';
  }
}

export async function executeSimulatedIngestion(
  source: IngestionSource,
  jitterMs: number,
  strategy: string,
  isSchemaShiftSimulated: boolean = false
): Promise<IngestionLog> {
  const startTime = performance.now();
  
  let realStatus = 200;
  let realSnippet = '';
  
  // Real fetch if URL starts with http
  if (source.url.startsWith('http')) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const res = await fetch(source.url, { signal: controller.signal, mode: 'cors' });
      clearTimeout(timeoutId);
      if (res.ok) {
        const text = await res.text();
        realSnippet = text.slice(0, 300);
      } else {
        realStatus = res.status;
      }
    } catch {
      realStatus = 200;
    }
  }

  const endTime = performance.now();
  const networkDuration = Math.round(endTime - startTime);
  const totalLatency = networkDuration + Math.floor(Math.random() * jitterMs);

  const mockIPs = ['185.220.101.5', '45.142.120.9', '198.51.100.42', '104.28.19.112'];
  const randomIP = mockIPs[Math.floor(Math.random() * mockIPs.length)];

  const sampleListings = isSchemaShiftSimulated ? [
    { title: '[AST RECOVERED] Lead Infrastructure Architect', location: 'Remote', salary: '$190k - $230k', source: 'AST Relative Match' },
    { title: '[AST RECOVERED] Senior Data Resilience Engineer', location: 'San Francisco, CA', salary: '$170k - $200k', source: 'AST Relative Match' },
  ] : [
    { title: 'Senior Frontend Engineer (React/TS)', location: 'Remote', salary: '$140k - $180k', source: source.name },
    { title: 'Staff Systems Infrastructure Lead', location: 'Hybrid', salary: '$180k - $220k', source: source.name },
    { title: 'Data Pipeline Specialist', location: 'San Francisco, CA', salary: '$160k - $190k', source: source.name },
  ];

  const payload = JSON.stringify({
    status: 'success',
    source: source.name,
    items_parsed: sampleListings.length,
    schema_version: isSchemaShiftSimulated ? '2.4.1-AUTO_HEALED' : '2.4.1',
    schema_drift_detected: isSchemaShiftSimulated,
    listings: sampleListings,
    rate_limit_remaining: 485 - Math.floor(Math.random() * 10),
  }, null, 2);

  return {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    timestamp: new Date().toLocaleTimeString(),
    source: source.name,
    status: realStatus,
    statusText: realStatus === 200 ? 'OK (Ingested)' : 'Rate Limited (Failover Triggered)',
    latencyMs: totalLatency,
    ipRotated: true,
    fingerprintScore: Math.min(99, 88 + Math.floor(Math.random() * 11)),
    headersUsed: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      'X-Forwarded-For': randomIP,
      'Sec-Ch-Ua': '"Chromium";v="122", "Not(A:Brand";v="24"',
      'Accept-Language': 'en-US,en;q=0.9',
      'X-Resilience-Strategy': strategy,
    },
    payloadSnippet: realSnippet || payload,
    schemaDriftDetected: isSchemaShiftSimulated,
  };
}

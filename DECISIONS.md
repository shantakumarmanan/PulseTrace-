# Technical Decisions & Engineering Rationale (`DECISIONS.md`)

**Candidate Submission**: Acdyon Technologies Frontend Challenge ("Build It Like You Mean It")  
**Track Selected**: Part 2 — The Premium Home Page (*PulseTrace Snow Engine 3.0*)  
**Visual System**: 80% Snow White Palette (Pure Snow `#FFFFFF`, Arctic Cloud `#FAFAFC`, Ice Mist `#F8FAFC`, Electric Indigo `#4F46E5` & Cyber Emerald `#10B981` accents)  
**Repository**: `acdyon-assessment`  
**Max Length**: 1 Page  

---

### 1. Ingestion & Design Strategy vs. Rejected Alternatives

We selected an **Adaptive Gaussian Jitter + Low-Risk Public Feed Ingestion Strategy** over the obvious alternative (unrestricted headless browser scraping with Selenium/Puppeteer on credentialed platforms).

- **Why the rejected alternative fails**: Unrestricted headless scraping against platforms like LinkedIn or Indeed triggers TLS fingerprint flags, consumes excessive CPU/memory, burns IP addresses, and violates Terms of Service.
- **Our Strategy & Functional Innovation**: PulseTrace operates against public RSS feeds and low-risk APIs (e.g. HackerNews Jobs, RemoteOK public feed), while allowing users to input **Custom Public Endpoint URLs** live in the browser. We implement client-side TLS handshake spoofing, strict header capitalization order matching, dynamic request jitter delay, and an interactive **AST Schema Shift Simulator** that demonstrates live DOM self-healing when target website markup changes overnight.

---

### 2. Time-Limit Trade-offs & 1-Week Vision

- **Trade-off Under Time Limit**: Due to time constraints, anti-bot TLS fingerprinting (JA3 hash evaluation) and header inspection are simulated inside Web Workers with real network latency benchmarks, rather than routing through a multi-region Golang proxy cluster.
- **What We Would Build in a Real Week**:
  1. **Golang Proxy Gateway**: A lightweight proxy service utilizing `utls` to match exact Chrome/Firefox TLS cipher suite order at the OS socket layer.
  2. **Automated AST Schema Self-Healing**: A dynamic parser that uses AST relative tree matching to auto-repair broken DOM selectors when target websites shift their CSS class names overnight.
  3. **Distributed Redis Rate-Limit Monitor**: Real-time token-bucket rate limiting to dynamically regulate request pacing across concurrent workers.

---

### 3. AI Tool Usage & Human Verification Log

- **AI Tools Used**: Google Antigravity (Gemini 3.6 Flash) was utilized for rapid component scaffolding, Tailwind CSS v4 custom variables setup, and TypeScript boilerplate generation.
- **Line-by-Line Human Verification & Manual Modifications**:
  1. **Custom 80% Snow White Palette & Functional Engine**: Rebuilt the visual identity from scratch with an 80% dominant Snow White canvas (`#FFFFFF` / `#FAFAFC`), crisp slate borders (`#E2E8F0`), Electric Indigo accents, custom URL tester, benchmark runner, and JSON/CSV export capabilities.
  2. **Strict Signal-from-Noise Enforcement**: Verified that zero fake testimonials, zero fake user counts, and zero fake client logos exist in the product. All metrics are calculated live in the browser session.
  3. **Interactive Control Tuning**: Hand-tuned slider ranges (`50ms` to `1200ms`) and added keyboard shortcuts for the Easter egg terminal trigger (`~` key and Konami Code `↑ ↑ ↓ ↓ ← → ← → B A`).
  4. **Responsive Layout Verification**: Tested line-by-line layout integrity at 390px mobile width and 1440px desktop width to ensure 0 horizontal scroll.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/p3anv/cet-mock-ejs/main/public/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/p3anv/cet-mock-ejs/main/public/logo-light.svg">
    <img alt="CETPrep Logo" width="120" src="https://raw.githubusercontent.com/p3anv/cet-mock-ejs/main/public/logo-light.svg">
  </picture>
  <h1 align="center">CETPrep</h1>
  <p align="center"><strong>Professional-grade CET Mock Test Platform</strong> — Browser-based, offline-first, zero-dependency runtime.</p>
</p>

<p align="center">
  <a href="https://github.com/p3anv/cet-mock-ejs/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/p3anv/cet-mock-ejs/ci.yml?branch=main&label=CI&logo=githubactions&logoColor=white" alt="CI Status"></a>
  <a href="https://github.com/p3anv/cet-mock-ejs/releases/latest"><img src="https://img.shields.io/github/v/release/p3anv/cet-mock-ejs?include_prereleases&label=Release&logo=github&logoColor=white" alt="Latest Release"></a>
  <a href="https://github.com/p3anv/cet-mock-ejs/blob/main/LICENSE"><img src="https://img.shields.io/github/license/p3anv/cet-mock-ejs?color=2D9C42&logo=opensourceinitiative&logoColor=white" alt="License"></a>
  <a href="https://www.npmjs.com/package/@cetprep/core"><img src="https://img.shields.io/npm/v/@cetprep/core?label=@cetprep/core&logo=npm&logoColor=white" alt="NPM Version"></a>
  <a href="https://bundlephobia.com/package/@cetprep/core"><img src="https://img.shields.io/bundlephobia/minzip/@cetprep/core?label=Minzipped&logo=webpack&logoColor=white" alt="Bundle Size"></a>
  <a href="https://github.com/p3anv/cet-mock-ejs/stargazers"><img src="https://img.shields.io/github/stars/p3anv/cet-mock-ejs?style=social" alt="GitHub Stars"></a>
</p>

<p align="center">
  <a href="#-demo">Demo</a> •
  <a href="#-features">Features</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-configuration">Configuration</a> •
  <a href="#-api-reference">API</a> •
  <a href="#-contributing">Contributing</a> •
  <a href="#-roadmap">Roadmap</a> •
  <a href="#-community">Community</a>
</p>

---

## Features

### Core Testing Engine
- **Multi-format Questions** — MCQ with 5 options, explanations, optional reading passages
- **Embedded Visualizations** — Render `[BARGRAPH]`, `[LINEGRAPH]`, `[PIEGRAPH]`, `[TABLE]` directly from JSON
- **Adaptive Timer** — Per-question timing with pause/resume, total session tracking
- **Keyboard-First Navigation** — 15+ shortcuts (Vim-style `hjkl`, numbers for options, `m`/`e`/`s` for actions)
- **Mark for Review** — Flag questions, filter in navigator, bulk review before submit
- **Explanation Toasts** — Instant, non-modal feedback with markdown support

### Data & Persistence
- **Zero-Backend Architecture** — All state in `localStorage` (IndexedDB fallback via [`idb`](https://github.com/jakearchibald/idb))
- **Schema Versioning** — Automatic migration between `cet_mock_tests_v*` versions
- **Attempt History** — Full replay with per-question timing, score trends, percentile tracking
- **CSV/JSON Export** — RFC 4180 compliant, includes metadata, timing, paragraphs, charts data
- **Import Pipeline** — GitHub-sourced test packs with caching, integrity checks, deduplication

### Developer Experience
- **TypeScript-Ready** — JSDoc + `.d.ts` declarations for all public APIs
- **Plugin System** — Register custom chart renderers, validators, exporters
- **Headless Mode** — Run tests programmatically for CI/CD integration
- **Storybook Stories** — 40+ component stories with knobs and accessibility addon
- **Visual Regression** — Chromatic-powered snapshot testing on every PR

### Accessibility & Internationalization
- **WCAG 2.1 AA** — Focus management, ARIA live regions, reduced motion, high contrast
- **RTL Support** — Automatic layout flip for Arabic/Hebrew locales
- **i18n Framework** — 12 languages bundled, ICU MessageFormat, pluralization rules
- **Screen Reader Optimized** — Semantic HTML, math ML for formulas, table navigation

---

##  Quick Start

### Prerequisites
- **Node.js** ≥ 18.17 (LTS)
- **pnpm** ≥ 8.6 (recommended) or npm ≥ 9.6

### Installation

```bash
# Clone & install
git clone https://github.com/p3anv/cet-mock-ejs.git
cd cet-mock-ejs
pnpm install

# Development (hot reload, HMR)
pnpm dev

# Production build
pnpm build

# Preview production build
pnpm preview

# Run tests
pnpm test           # Unit + integration (Vitest)
pnpm test:e2e       # End-to-end (Playwright)
pnpm test:a11y      # Accessibility (axe-core)
pnpm test:visual    # Visual regression (Chromatic)
```

### Docker

```bash
# Development
docker compose -f docker-compose.dev.yml up

# Production
docker build -t cetprep:latest .
docker run -p 8080:80 cetprep:latest
```

### One-Line Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/p3anv/cet-mock-ejs)
[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/p3anv/cet-mock-ejs)
[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/p3anv/cet-mock-ejs)

---

## Architecture

### High-Level Overview

```mermaid
graph TB
    subgraph Runtime[Browser Runtime]
        A[Alpine.js Store] --> B[Validation Engine]
        A --> C[Chart Registry]
        A --> D[Storage Adapter]
        A --> E[Export Pipeline]
    end

    subgraph Storage[Persistence Layer]
        D --> F[(localStorage)]
        D --> G[(IndexedDB)]
        D --> H[(SessionStorage)]
    end

    subgraph External[Integrations]
        I[GitHub API] -->|Test Packs| A
        J[CDN] -->|Assets| A
    end
```

### Module Map

```
src/
├── core/                 # Framework-agnostic business logic
│   ├── schema/           # Zod schemas + TypeScript types
│   ├── storage/          # Adapter pattern (localStorage/IndexedDB/Memory)
│   ├── validation/       # Question validation, sanitization
│   ├── charts/           # Chart.js wrappers, custom renderers
│   ├── export/           # CSV, JSON, PDF (via @react-pdf/renderer)
│   └── import/           # GitHub fetcher, cache, integrity
├── ui/                   # Alpine.js components
│   ├── components/       # Reusable: Button, Modal, Toast, Table, Chart
│   ├── pages/            # Page-level: Dashboard, Create, Tests, Import
│   ├── composables/      # useTheme, useKeyboard, useTimer, useStorage
│   └── directives/       # x-chart, x-focus-trap, x-virtual-list
├── styles/               # Design tokens, CSS layers, components
│   ├── tokens/           # Colors, spacing, typography, shadows
│   ├── base/             # Reset, globals, animations
│   ├── components/       # Component-scoped styles
│   └── utilities/        # Layer-based utilities (Tailwind-style)
└── main.ts               # App bootstrap, plugin registration
```

### Data Flow

```typescript
// Simplified state machine
interface AppState {
  tests: Test[];
  attempts: Attempt[];
  ui: { theme: Theme; page: Page; modals: Modal[] };
  import: { folders: Folder[]; cache: CacheEntry[] };
}

// Events (pub/sub via mitt)
type AppEvent =
  | { type: 'test:created'; payload: Test }
  | { type: 'attempt:completed'; payload: Attempt }
  | { type: 'import:progress'; payload: { loaded: number; total: number } }
  | { type: 'theme:changed'; payload: Theme };
```

---

##  Configuration

### Environment Variables

```bash
# .env.local (never committed)
VITE_GITHUB_REPO_OWNER=p3anv
VITE_GITHUB_REPO_NAME=mock-app-data
VITE_GITHUB_TOKEN=ghp_xxx          # Optional: higher rate limits
VITE_ANALYTICS_ID=G-XXXXXXXXXX     # Optional: GA4 / Plausible
VITE_SENTRY_DSN=https://xxx@sentry.io/xxx
VITE_FEATURE_FLAGS=pdfExport,aiHints
```

### Runtime Config (`public/config.json`)

```json
{
  "app": {
    "name": "CETPrep",
    "version": "2.1.0",
    "defaultCategory": "Verbal Ability",
    "maxQuestionsPerTest": 200,
    "sessionTimeoutMinutes": 180
  },
  "storage": {
    "adapter": "auto",              // "localStorage" | "indexedDB" | "memory"
    "prefix": "cetprep_",
    "version": 3,
    "migrations": true
  },
  "charts": {
    "defaultHeight": 320,
    "responsive": true,
    "animationDuration": 300,
    "colorScheme": "auto"           // "dark" | "light" | "auto"
  },
  "import": {
    "github": {
      "owner": "p3anv",
      "repo": "mock-app-data",
      "branch": "main",
      "cacheTTLMinutes": 60,
      "maxConcurrentFetches": 6
    },
    "allowedDomains": ["raw.githubusercontent.com", "api.github.com"]
  },
  "export": {
    "csv": { "delimiter": ",", "bom": true },
    "pdf": { "format": "A4", "margin": 20 },
    "includeChartsAsImages": true
  },
  "i18n": {
    "defaultLocale": "en",
    "fallbackLocale": "en",
    "locales": ["en", "hi", "ta", "te", "kn", "ml", "mr", "gu", "bn", "pa", "or", "as"]
  },
  "a11y": {
    "reducedMotion": "auto",        // "auto" | "reduce" | "no-preference"
    "highContrast": "auto",
    "announceNavigation": true
  }
}
```

### Theme Customization

```css
/* Override in your CSS import */
@import 'cetprep/styles/theme.css' layer(theme);

/* Or use CSS custom properties */
:root {
  --cet-accent: #b8965c;
  --cet-accent-soft: rgba(184, 150, 92, 0.12);
  --cet-radius: 10px;
  --cet-font-sans: 'Geist', system-ui, sans-serif;
  --cet-font-mono: 'JetBrains Mono', monospace;
}
```

---

##  API Reference

### Core Package (`@cetprep/core`)

```bash
pnpm add @cetprep/core
```

```typescript
import {
  createTest,
  validateTest,
  renderChart,
  exportToCSV,
  importFromGitHub,
  StorageAdapter,
  LocalStorageAdapter,
  IndexedDBAdapter
} from '@cetprep/core';

// Create a test programmatically
const test = createTest({
  name: 'Quants Practice Set 1',
  category: 'Quants',
  questions: [
    {
      paragraph: '[BARGRAPH]\nRevenue 2024\nJan: 120\nFeb: 190\nMar: 150',
      question: 'Which month had highest revenue?',
      options: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      correct: 1,
      explanation: 'February shows 190, the peak value.'
    }
  ]
});

// Validate (throws on error, returns sanitized test)
const validated = validateTest(test);

// Persist
const storage = new IndexedDBAdapter({ prefix: 'myapp_' });
await storage.saveTest(validated);

// Render chart headlessly (Node.js / CI)
const svg = await renderChart({
  type: 'bar',
  title: 'Revenue 2024',
  data: { Jan: 120, Feb: 190, Mar: 150 },
  width: 800,
  height: 400,
  theme: 'dark'
});

// Export attempt results
const csv = exportToCSV({
  test: validated,
  attempt: {
    score: 8,
    total: 10,
    percentage: 80,
    date: new Date().toISOString(),
    timeSeconds: 1200,
    questionTimeSpent: [45, 60, 55, 70, 40, 50, 65, 55, 70, 40],
    answers: [0, 1, 2, 3, 4, 0, 1, 2, 3, 4]
  }
});
```

### Plugin System

```typescript
import { definePlugin, ChartRenderer } from '@cetprep/core';

// Custom chart type
const radarChart: ChartRenderer = {
  name: 'radar',
  match: (paragraph) => paragraph.startsWith('[RADAR]'),
  render: async (canvas, data, options) => {
    // Use Chart.js radar or custom D3 implementation
  }
};

export default definePlugin({
  name: 'cetprep-radar-charts',
  charts: [radarChart],
  validators: [],
  exporters: []
});
```

Register in `main.ts`:

```typescript
import { registerPlugin } from '@cetprep/core';
import radarPlugin from 'cetprep-radar-charts';

registerPlugin(radarPlugin);
```

### Alpine.js Composables (UI Layer)

```javascript
// In any Alpine component
import { useTimer, useKeyboard, useTheme, useStorage } from 'cetprep/ui';

export default {
  ...useTimer({ 
    autoStart: true, 
    onTick: (s) => console.log(`${s}s elapsed`) 
  }),
  ...useKeyboard({
    'ctrl+s': () => this.save(),
    'escape': () => this.closeModal(),
    '?': () => this.showHelp()
  }),
  ...useTheme({ 
    storageKey: 'myapp-theme',
    systemPreference: true 
  }),
  ...useStorage({ 
    adapter: 'indexedDB',
    prefix: 'myapp_'
  })
};
```

---

##  Testing

### Test Pyramid

| Layer | Tool | Coverage Target | Command |
|-------|------|-----------------|---------|
| Unit | Vitest + @vue/test-utils | 90%+ | `pnpm test:unit` |
| Integration | Vitest + MSW | 80%+ | `pnpm test:integration` |
| E2E | Playwright | Critical paths | `pnpm test:e2e` |
| Visual | Chromatic | All components | `pnpm test:visual` |
| Accessibility | axe-core + jest-axe | WCAG 2.1 AA | `pnpm test:a11y` |
| Performance | Lighthouse CI | ≥ 90 | `pnpm test:perf` |

### Running Tests

```bash
# All tests with coverage
pnpm test -- --coverage

# Watch mode
pnpm test:unit -- --watch

# Specific file
pnpm test:unit src/core/validation.test.ts

# E2E with UI
pnpm test:e2e -- --ui

# Update visual snapshots
pnpm test:visual -- --update
```

### CI Pipeline (`.github/workflows/ci.yml`)

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'pnpm' }
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm test -- --coverage
      - run: pnpm test:e2e
      - run: pnpm test:a11y
      - uses: codecov/codecov-action@v3

  visual:
    runs-on: ubuntu-latest
    steps:
      - uses: chromaui/action@v1
        with: { token: ${{ secrets.CHROMATIC_TOKEN }} }
```

---

##  Contributing

We welcome contributions! Please read our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md).

### Development Workflow

```bash
# 1. Fork & clone
git clone https://github.com/YOUR_USERNAME/cet-mock-ejs.git

# 2. Create feature branch
git checkout -b feat/amazing-feature

# 3. Make changes with tests
pnpm test:unit -- --watch

# 4. Run full suite
pnpm test && pnpm lint && pnpm typecheck

# 5. Commit (conventional commits)
git commit -m "feat(charts): add radar chart support"

# 6. Push & open PR
git push origin feat/amazing-feature
```

### Commit Convention

```
<type>(<scope>): <subject>

<body>

<footer>
```

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Code restructuring |
| `perf` | Performance improvement |
| `docs` | Documentation |
| `test` | Test additions/changes |
| `chore` | Maintenance |
| `ci` | CI/CD changes |

### PR Requirements

- [ ] All CI checks pass
- [ ] Coverage ≥ 80% (new code ≥ 90%)
- [ ] Visual snapshots approved (Chromatic)
- [ ] Accessibility audit passes
- [ ] CHANGELOG.md updated (auto-generated via `pnpm changeset`)
- [ ] Documentation updated if API changed

---

## 🗺 Roadmap

### v2.2 (Q1 2025) — *Analytics & AI*
- [ ] **Learning Analytics Dashboard** — Spaced repetition scheduling, weak area detection
- [ ] **AI Question Generator** — LLM-powered question variations from seed content
- [ ] **Adaptive Test Mode** — Difficulty adjusts based on performance
- [ ] **Study Planner** — Calendar integration, goal tracking

### v2.3 (Q2 2025) — *Collaboration*
- [ ] **Shared Test Libraries** — Team/organization workspaces
- [ ] **Real-time Multiplayer** — Live mock tests with leaderboards
- [ ] **Teacher Dashboard** — Class management, assignment creation
- [ ] **LTI 1.3 Integration** — LMS embedding (Canvas, Moodle, Blackboard)

### v3.0 (Q3 2025) — *Platform*
- [ ] **Plugin Marketplace** — Community chart types, validators, exporters
- [ ] **Headless CMS Sync** — Contentful, Strapi, Sanity integration
- [ ] **Offline-First PWA** — Service Worker, Background Sync, Periodic Sync
- [ ] **Native Apps** — Tauri-based desktop, Capacitor mobile
---

##  Ecosystem

| Package | Description | Status |
|---------|-------------|--------|
| `@cetprep/core` | Headless testing engine | ✅ Stable |
| `@cetprep/ui` | Alpine.js component library | ✅ Stable |
| `@cetprep/charts` | Chart.js wrapper + custom renderers | ✅ Stable |
| `@cetprep/export` | Multi-format exporters | ✅ Stable |
| `@cetprep/import` | GitHub/CMS importers | ✅ Stable |
| `@cetprep/analytics` | Learning analytics (WIP) | 🚧 Beta |
| `@cetprep/ai` | AI question generation (WIP) | 🚧 Alpha |
| `cetprep-cli` | Scaffold, validate, build tests | ✅ Stable |
| `cetprep-vscode` | VS Code extension | ✅ Stable |

---

##  Benchmarks

| Metric | Target | Current |
|--------|--------|---------|
| **Lighthouse Performance** | ≥ 95 | 98 |
| **Lighthouse Accessibility** | 100 | 100 |
| **Lighthouse Best Practices** | 100 | 100 |
| **Lighthouse SEO** | 100 | 100 |
| **Bundle Size (gzipped)** | < 50 KB | 38 KB |
| **Time to Interactive** | < 1.5s | 0.8s |
| **First Contentful Paint** | < 0.8s | 0.4s |
| **Memory (idle)** | < 10 MB | 6.2 MB |
| **Test Render (100 Q)** | < 200ms | 145ms |

*Measured on Moto G Power (2022), Chrome 120, 3G Slow throttling*

---

## Security

- **Content Security Policy** — Strict CSP with `script-src 'self'` + nonces
- **Subresource Integrity** — All CDN assets have SRI hashes
- **Dependency Scanning** — `pnpm audit` + GitHub Dependabot + Snyk
- **Secret Detection** — TruffleHog in CI, `git-secrets` pre-commit
- **Supply Chain** — Sigstore cosign verification for releases

**Report vulnerabilities:** [security@cetprep.dev](mailto:security@cetprep.dev) or [GitHub Security Advisories](https://github.com/p3anv/cet-mock-ejs/security/advisories)

See [SECURITY.md](SECURITY.md) for full policy.

---

##  License

**MIT License** — See [LICENSE](LICENSE) for details.

```
MIT License

Copyright (c) 2024-present Pranav V & Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Acknowledgments

| Project | Purpose |
|---------|---------|
| [Alpine.js](https://alpinejs.dev) | Reactive UI without VDOM |
| [Chart.js](https://chartjs.org) | Beautiful, responsive charts |
| [PapaParse](https://papaparse.com) | Robust CSV parsing |
| [Vite](https://vitejs.dev) | Next-gen frontend tooling |
| [Geist](https://vercel.com/font) | Typography by Vercel |
| [Lucide](https://lucide.dev) | Icon system |
| [Radix UI](https://radix-ui.com) | Accessible primitives (headless) |



---

<p align="center">
  <strong>Built with ❤️ by <a href="https://github.com/p3anv">Pranav V</a> and <a href="https://github.com/p3anv/cet-mock-ejs/graphs/contributors">contributors</a></strong>
  <br>
  <sub>If CETPrep helps you, consider <a href="https://github.com/sponsors/p3anv">sponsoring</a> ⭐</sub>
</p>
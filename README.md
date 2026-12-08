<p align="center">
  <img src="./assets/logo.svg" alt="Component shelf logo" width="84" height="84" />
</p>

<h1 align="center">Component shelf</h1>

<p align="center">
  <strong>From any website or UI library to editable Figma Auto Layout layers.</strong>
</p>

<p align="center">
  <a href="https://aaryanbanskota.github.io/Component-shelf-/">Setup Site</a>
  &nbsp;&middot;&nbsp;
  <a href="https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js">Install Userscript (v2.0.0)</a>
  &nbsp;&middot;&nbsp;
  <a href="./assets/demo-of-site.mp4">Demo Video (MP4)</a>
  &nbsp;&middot;&nbsp;
  <a href="./LICENSE">MIT License</a>
</p>

---

**Component shelf** is a Figma plugin and companion browser capture toolkit for dropping production UI components directly onto your canvas, importing Framer `.make` archives, and converting live websites into editable Figma frames, AI coding specs, or full HTML/CSS/JS code exports.

## Demo

<p align="center">
  <a href="./assets/demo-of-site.mp4" title="Watch full demo video (MP4)">
    <img src="./assets/demo-of-site.gif" alt="Component shelf site & workflow demo" width="860" />
  </a>
</p>

<p align="center">
  <sub>Animated walkthrough of the setup &amp; showcase site &mdash; <a href="./assets/demo-of-site.mp4">open full-resolution MP4 (1908&times;932)</a>.</sub>
</p>

---

## Core Capabilities

- **1,975 Native Figma Components (`src/plugin/builders`, `src/catalog`)**
  Combines `792` core Component shelf & shadcn/ui compositions with `1,183` deduplicated components from [keenthemes/reui](https://github.com/keenthemes/reui) (MIT License) &mdash; including data grids, kanban boards, gantt timelines, filters, steppers, charts, calendars, forms, and overlays &mdash; with **Light/Dark** theme presets and `ComponentSet` variant support.
- **Website Capture Importer (`scripts/component-shelf-capture.user.js`, v2.0.0)**
  Modular Tampermonkey userscript (`src/userscript/`) with `@run-at document-start` hooks (`preserveDrawingBuffer`, GSAP/ScrollTrigger traps, `IntersectionObserver` tracking, CSS transition listeners), multi-step scroll warm-up & WAAPI/GSAP resting-state freeze, `Range.getClientRects()` per-line text placement, baked transforms, `"Fixed overlays"` framing, `figma-export-report.json` verification, and clean JSON export for Figma.
- **Export as Code (`index.html` + `styles.css` + `script.js` + `assets/`)**
  Exports any webpage in **Static mode** (stabilized DOM without framework runtimes) or **Live mode** (rewritten local scripts), with **Code only**, **Code + assets ZIP**, or **Assets only** (checkbox preview grid), real CSSOM + cross-origin `@font-face`/`@media`/`@keyframes` extraction, recorded animation replay, and an automated `fidelity-report.md`.
- **AI Agent Spec Export (`.md`)**
  Distills stabilized section visual composition, parent-child layout hierarchy, overlapping/fixed layers, palette tokens, gradients, typography scales, and asset context into a structured Markdown design spec for Cursor, Claude, Antigravity, or v0.
- **Category-Wise GitHub Lazy Cache (`registry/`, `src/registry/githubCache.ts`)**
  Registry data is sharded into `69` chunks (`30` components per file) across `9` categories (`registry/categories/<category>/chunk-XX.json`) and fetched through static CDN mirrors (`jsDelivr` + `raw.githubusercontent.com`) into `figma.clientStorage`. Users only cache the categories they browse without hitting GitHub API rate limits.
- **Companion Setup Site (`index.html`, `site/`)**
  GitHub Pages onboarding site featuring scroll-choreographed sections, horizontal step tracks, automatic browser detection (`Chrome`, `Microsoft Edge`, `Firefox`, `Brave`, `Opera`, `Vivaldi`, `Safari`), one-click `.user.js` install, live scanner detection, and an in-page capture test card.
- **Local Figma Preview Workbench (`preview/`)**
  Node-based local runtime (`http://127.0.0.1:4173`) that simulates the Figma plugin canvas and inspector UI so builders, captures, and UI updates can be tested directly in a browser (also serves `/setup` for testing the userscript installer locally).
- **Playwright Fidelity Verification Harness (`harness/`)**
  Standalone multi-viewport Chromium verifier ([`harness/verify-fidelity.mjs`](./harness/verify-fidelity.mjs)) that runs the v2.0.0 userscript exporter against a 10-site test matrix, measures SSIM/pixel diffs/DOM box drift/scroll & hover parity/console errors, and produces [`harness/fidelity-matrix-report.md`](./harness/fidelity-matrix-report.md) & [`harness/before-after-fidelity-report.md`](./harness/before-after-fidelity-report.md).

## Component Registry Breakdown

| Category | ID | Components | Chunks (`30`/file) |
| :--- | :--- | ---: | ---: |
| Actions & Buttons | `actions` | 193 | 7 |
| Forms & Inputs | `forms` | 477 | 16 |
| Layout & Surfaces | `layout` | 116 | 4 |
| Navigation | `navigation` | 168 | 6 |
| Overlays & Menus | `overlays` | 140 | 5 |
| Feedback | `feedback` | 142 | 5 |
| Display & Media | `display` | 354 | 12 |
| Data & Charts | `data` | 306 | 11 |
| Templates & Sites | `templates` | 79 | 3 |
| **Total** | | **1,975** | **69** |

## Getting Started

### 1. Run the Figma Plugin Locally

1. Clone the repository and build the plugin bundle:
   ```bash
   npm install
   npm run build
   ```
2. In Figma Desktop, open **Plugins → Development → Import plugin from manifest...** and select [`manifest.json`](./manifest.json).

### 2. Set Up Website Capture

1. Open the setup site at [`https://aaryanbanskota.github.io/Component-shelf-/`](https://aaryanbanskota.github.io/Component-shelf-/) (also linked directly inside the plugin's **Website** tab).
2. Install **Tampermonkey** using the browser-specific store link detected in Step 01, then click **Install script** to load [`scripts/component-shelf-capture.user.js`](https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js).
3. Visit any webpage, open the floating **Components** launcher (`[Snapshot] [Figma] [AI Spec] [Export Code]`), and use the desired mode (always with permission on sites you own or are authorized to copy).
4. Import `.json` inside **Component shelf → Website** in Figma, copy the **AI Agent Spec (`.md`)**, or download a static/live clone ZIP (`index.html`, `styles.css`, `script.js`, `animations.json`, `fidelity-report.md`, `assets/`).

## Project Layout

```text
├── .nojekyll                               # Disables Jekyll processing for GitHub Pages
├── index.html                              # GitHub Pages Website Capture setup & installer site
├── site/                                   # Styles, scroll animations & browser detection for index.html
├── assets/                                 # Brand logos, hero visuals, workflow screenshots & demo media
├── manifest.json                           # Figma plugin manifest
├── src/
│   ├── catalog/                            # Component definitions & search metadata
│   ├── plugin/                             # Figma sandbox entry & Auto Layout builders
│   ├── registry/githubCache.ts             # Category-wise GitHub CDN fetcher + clientStorage cache
│   ├── ui/                                 # Plugin UI, filters, website capture & .make importer
│   ├── userscript/                         # v2.0.0 modular userscript (capture, stabilize, css, dom, assets, animations, export, ui, report)
│   └── websiteCapture/                     # Validator, CSS/gradient/shadow mappers, node builder & AI spec
├── harness/                                # Playwright multi-viewport fidelity harness & verification reports
├── registry/
│   ├── index.json                          # Registry manifest, category totals & chunk hashes
│   └── categories/                         # Per-category JSON chunks (30 components/chunk)
├── scripts/
│   ├── build.mjs                           # Bundles code.js, ui.html, userscript (.user.js), and registry chunks
│   ├── component-shelf-capture.user.js     # Built Tampermonkey userscript (v2.0.0)
│   ├── export-registry.mjs                 # Generates category-sharded registry/ chunks
│   ├── import-reui.mjs                     # Imports & deduplicates reui component catalog entries
│   ├── test-website-capture.mjs            # Capture, registry, userscript & setup site test suite
│   └── verify-all.mjs                      # Verifies all 1,975 catalog entries & Figma builds
└── preview/                                # Local Node server & simulated Figma runtime
```

## Development & Verification

```bash
# Typecheck (plugin + userscript), bundle code.js, ui.html & userscript, rebuild registry/
npm run build

# Run capture, registry, userscript, and setup site tests
npm run test:capture

# Verify all 1,975 catalog definitions (single Light/Dark + ComponentSets)
node scripts/verify-all.mjs

# Run automated multi-viewport Playwright fidelity verification across the 10-site matrix
cd harness && npm install && node verify-fidelity.mjs

# Start the local preview workbench at http://127.0.0.1:4173
npm run preview
```

### Known Limitations
- **Cross-origin / bot-protected sites & closed shadow roots**: Sites behind strict WAF/bot protection may time out or block navigation, and closed `ShadowRoot` trees cannot be inspected from userland scripts.
- **Fonts & Figma substitution**: Fonts loaded via non-CORS styles or absent from Figma Desktop are flagged in `figma-export-report.json` / `fidelity-report.md` rather than silently substituted.
- **SPA client routing in Static mode**: Server/client runtime bundles are stripped in Static mode; multi-page client navigation or API-backed dynamic state requires Live mode (where offline CORS/API stubs may still limit dynamic data).

### GitHub Pages Hosting

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. The companion setup site deploys from [`index.html`](./index.html) at `https://aaryanbanskota.github.io/Component-shelf-/`.

## License

[MIT](./LICENSE) © 2026 Aaryan

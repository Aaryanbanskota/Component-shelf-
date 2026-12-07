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
  <a href="https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js">Install Userscript (v1.0.0)</a>
  &nbsp;&middot;&nbsp;
  <a href="./assets/demo-of-site.mp4">Demo Video (MP4)</a>
  &nbsp;&middot;&nbsp;
  <a href="./LICENSE">MIT License</a>
</p>

---

**Component shelf** is a Figma plugin and companion browser capture toolkit for dropping production UI components directly onto your canvas, importing Framer `.make` archives, and converting live websites into editable Figma frames or AI coding specs.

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
- **Website Capture Importer (`scripts/component-shelf-capture.user.js`, v1.0.0)**
  Tampermonkey userscript that preserves WebGL buffers (`preserveDrawingBuffer`), auto-scrolls pages & expands inner scrollers, deduplicates sticky headers, normalizes `OKLCH`/linear/radial/conic gradients, expands SVG `<use>` sprites, converts WebP/AVIF & CSS masks into Figma-compatible assets, and exports clean JSON for Figma.
- **AI Agent Spec Export (`.md`)**
  Distills extracted palette tokens, gradients, typography scales, spacing rules, section hierarchy, and clean media references into a compact Markdown design spec ready for Cursor, Claude, Antigravity, or v0.
- **Category-Wise GitHub Lazy Cache (`registry/`, `src/registry/githubCache.ts`)**
  Registry data is sharded into `69` chunks (`30` components per file) across `9` categories (`registry/categories/<category>/chunk-XX.json`) and fetched through static CDN mirrors (`jsDelivr` + `raw.githubusercontent.com`) into `figma.clientStorage`. Users only cache the categories they browse without hitting GitHub API rate limits.
- **Companion Setup Site (`index.html`, `site/`)**
  GitHub Pages onboarding site featuring scroll-choreographed sections, horizontal step tracks, automatic browser detection (`Chrome`, `Microsoft Edge`, `Firefox`, `Brave`, `Opera`, `Vivaldi`, `Safari`), one-click `.user.js` install, live scanner detection, and an in-page capture test card.
- **Local Figma Preview Workbench (`preview/`)**
  Node-based local runtime (`http://127.0.0.1:4173`) that simulates the Figma plugin canvas and inspector UI so builders, captures, and UI updates can be tested directly in a browser.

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
3. Visit any webpage, open the floating mascot launcher, and run **Scroll & Snap Whole Site**.
4. Import the generated `.json` inside **Component shelf → Website** in Figma, or click **Copy AI Agent Spec (.md)** to hand the design spec to a coding agent.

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
│   └── websiteCapture/                     # Validator, CSS/gradient/shadow mappers, node builder & AI spec
├── registry/
│   ├── index.json                          # Registry manifest, category totals & chunk hashes
│   └── categories/                         # Per-category JSON chunks (30 components/chunk)
├── scripts/
│   ├── build.mjs                           # Builds code.js, ui.html, and registry chunks
│   ├── component-shelf-capture.user.js     # Tampermonkey capture script (v1.0.0)
│   ├── export-registry.mjs                 # Generates category-sharded registry/ chunks
│   ├── import-reui.mjs                     # Imports & deduplicates reui component catalog entries
│   ├── test-website-capture.mjs            # Capture, registry, userscript & setup site test suite
│   └── verify-all.mjs                      # Verifies all 1,975 catalog entries & Figma builds
└── preview/                                # Local Node server & simulated Figma runtime
```

## Development & Verification

```bash
# Typecheck, bundle code.js & ui.html, and rebuild registry/ chunks
npm run build

# Run capture, registry, userscript, and setup site tests
npm run test:capture

# Verify all 1,975 catalog definitions (single Light/Dark + ComponentSets)
node scripts/verify-all.mjs

# Start the local preview workbench at http://127.0.0.1:4173
npm run preview
```

### GitHub Pages Hosting

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. The companion setup site deploys from [`index.html`](./index.html) at `https://aaryanbanskota.github.io/Component-shelf-/`.

## License

[MIT](./LICENSE) © 2026 Aaryan

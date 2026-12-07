<p align="center">
  <img src="./assets/logo.svg" alt="Component shelf logo" width="84" height="84" />
</p>

<h1 align="center">Component shelf</h1>

<p align="center">
  From any website or UI library to editable Figma Auto Layout layers.
</p>

---

Component shelf is a Figma plugin and companion browser capture toolkit for inserting production UI components, importing Framer `.make` archives, and capturing live websites into editable Figma frames or compact AI coding specs.

## What’s Included

- **1,975 Native Figma Components** (`src/plugin/builders`, `src/catalog`): Includes the core Component shelf & shadcn/ui library (`792` components) plus `1,183` unique, deduplicated compositions from [keenthemes/reui](https://github.com/keenthemes/reui) (`MIT License`, buttons, button-groups, data grids, gantt, kanban, filters, steppers, traces, forms, overlays, charts, calendars, and more) with Light/Dark theme presets and ComponentSet variant support.
- **Website Capture Importer (`scripts/component-shelf-capture.user.js`, v1.0.0)**: Tampermonkey userscript that auto-scrolls pages, expands inner scrollers, normalizes OKLCH/linear/radial/conic gradients, converts WebP/AVIF & CSS masks/icon fonts to clean Figma-compatible assets, expands SVG `<use>` sprites, and exports JSON for Figma.
- **1-Click Scanner Setup Site (`index.html`, `site/`)**: GitHub Pages companion site that auto-detects the user’s browser (Chrome, Edge, Firefox, Safari), links directly to Tampermonkey and one-click `.user.js` install, detects when the script is active, and lets users test-capture right on the page.
- **AI Design Spec Export (`.md`)**: Distills colors, gradients, typography scales, spacing tokens, layout hierarchy, and clean media references into a compact Markdown file ready for Cursor, Antigravity, Claude, or v0.
- **Category-Wise GitHub Lazy Cache (`registry/`)**: Sharded by category (`registry/categories/<category>/chunk-XX.json`, `30` components/chunk) and served from static CDN mirrors (`jsDelivr` + `raw.githubusercontent.com`) so users fetch & cache exactly the categories they need in `figma.clientStorage` without rate limits.
- **Local Preview Workbench (`preview/`)**: Simulated Figma canvas and inspector UI running on Node so you can test component builders and captures locally in a browser.

## Project Structure

```text
├── .nojekyll                               # Disables Jekyll processing for GitHub Pages
├── index.html                              # GitHub Pages Website Capture setup & installer site
├── site/                                   # Styles and browser detection logic for index.html
├── assets/logo.svg                         # Brand logo SVG
├── manifest.json                           # Figma plugin manifest
├── src/
│   ├── catalog/                            # Component definitions & search index
│   ├── plugin/                             # Figma sandbox entry & Auto Layout builders
│   ├── registry/githubCache.ts             # Batch GitHub CDN fetcher + persistent cache
│   ├── ui/                                 # Plugin UI, filters, website capture & .make importer
│   └── websiteCapture/                     # Validator, CSS/gradient/shadow mappers, Figma node builder & AI spec
├── registry/
│   ├── index.json                          # Category-wise registry manifest & chunk hashes
│   └── categories/                         # Sharded per-category batches (30 items/file)
├── scripts/
│   ├── build.mjs                           # Builds code.js, ui.html, and registry chunks
│   ├── component-shelf-capture.user.js     # Tampermonkey capture script (v1.0.0)
│   ├── export-registry.mjs                 # Generates category-sharded registry/ chunks
│   ├── test-website-capture.mjs            # Capture & category-wise registry tests
│   └── verify-all.mjs                      # Verifies all 1,975 catalog entries & Figma builds
└── preview/                                # Browser Figma preview server & runtime
```

## Development

Install dependencies:

```bash
npm install
```

Build the Figma plugin (`code.js`, `ui.html`) and regenerate `registry/` chunks:

```bash
npm run build
```

Run tests and catalog verification:

```bash
npm run test:capture
node scripts/verify-all.mjs
```

Launch the local browser preview workbench at `http://127.0.0.1:4173`:

```bash
node preview/server.mjs
```

## Using Website Capture (Tampermonkey)

- **1-Click Setup Page (GitHub Pages):** Visit [`https://aaryanbanskota.github.io/Component-shelf-/`](https://aaryanbanskota.github.io/Component-shelf-/) (linked directly inside the Figma plugin's **Website** view).
- **Direct Userscript Install:** Open [`scripts/component-shelf-capture.user.js`](https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js) with Tampermonkey installed and click **Install**.
- **Capturing & Importing:**
  1. Open any website, click the floating mascot launcher, and run **Scroll & Snap Whole Site**.
  2. Copy or download the `.json` capture and paste/drop it into **Component shelf → Website** inside Figma (or copy the **AI Agent Spec (.md)** to rebuild the design in React/Tailwind).

### Enabling GitHub Pages Hosting

1. Open your GitHub repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. GitHub will deploy [`index.html`](index.html) live at `https://aaryanbanskota.github.io/Component-shelf-/`.

## License

[MIT](./LICENSE) © 2026 Aaryan

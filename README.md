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

- **792 Native Figma Components** (`src/plugin/builders`, `src/catalog`): Primitives, multi-part compositions, cards, charts, flows, mobile patterns, and full page sections with Light/Dark theme presets and ComponentSet variant support.
- **Website Capture Importer (`scripts/component-shelf-capture.user.js`, v1.0.0)**: Tampermonkey userscript that auto-scrolls pages, expands inner scrollers, normalizes OKLCH/linear/radial/conic gradients, converts WebP/AVIF & CSS masks/icon fonts to clean Figma-compatible assets, expands SVG `<use>` sprites, and exports JSON for Figma.
- **AI Design Spec Export (`.md`)**: Distills colors, gradients, typography scales, spacing tokens, layout hierarchy, and clean media references into a compact Markdown file ready for Cursor, Antigravity, Claude, or v0.
- **GitHub Lazy Cache Registry (`registry/`)**: Sharded component catalog (`30` components per JSON chunk) served from static CDN mirrors and cached persistently in `figma.clientStorage` batch by batch to avoid rate limits.
- **Local Preview Workbench (`preview/`)**: Simulated Figma canvas and inspector UI running on Node so you can test component builders and captures locally in a browser.

## Project Structure

```text
├── assets/logo.svg                         # Brand logo SVG
├── manifest.json                           # Figma plugin manifest
├── src/
│   ├── catalog/                            # Component definitions & search index
│   ├── plugin/                             # Figma sandbox entry & Auto Layout builders
│   ├── registry/githubCache.ts             # Batch GitHub CDN fetcher + persistent cache
│   ├── ui/                                 # Plugin UI, filters, website capture & .make importer
│   └── websiteCapture/                     # Validator, CSS/gradient/shadow mappers, Figma node builder & AI spec
├── registry/
│   ├── index.json                          # Registry manifest & chunk hashes
│   └── chunks/                             # Sharded catalog batches (30 items/file)
├── scripts/
│   ├── build.mjs                           # Builds code.js, ui.html, and registry chunks
│   ├── component-shelf-capture.user.js     # Tampermonkey capture script (v1.0.0)
│   ├── export-registry.mjs                 # Generates registry/ chunks
│   ├── test-website-capture.mjs            # Capture & registry unit/integration tests
│   └── verify-all.mjs                      # Verifies all 792 catalog entries & Figma builds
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

1. Install Tampermonkey and create a new script using [`scripts/component-shelf-capture.user.js`](scripts/component-shelf-capture.user.js).
2. Open any website, click the floating mascot launcher, and run **Scroll & Snap Whole Site**.
3. Copy or download the `.json` capture and paste/drop it into **Component shelf → Website** inside Figma (or copy the **AI Agent Spec (.md)** to rebuild the design in React/Tailwind).

## License

[MIT](./LICENSE) © 2026 Aaryan

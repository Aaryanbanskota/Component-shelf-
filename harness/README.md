# Component Shelf — Fidelity Verification Harness

Standalone Playwright harness (outside the Tampermonkey userscript) that launches headless Chromium (`/usr/bin/google-chrome`), runs the built `scripts/component-shelf-capture.user.js` exporter on each target URL, serves the exported `/site` folder locally, and compares Original vs. Clone across responsive viewports (`1920`, `1440`, `1024`, `810`, `390`).

## Usage

```bash
cd harness
PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install
node verify-fidelity.mjs
# Or filter a single target:
node verify-fidelity.mjs --only=01-component-shelf
```

## Checks Performed
- Full-page screenshot luminance SSIM & pixel difference percentage (`pngjs`)
- Normalized DOM `innerText` length & exactness comparison
- Top-60 element bounding box deltas (`max |dx|`, `max |dy|`)
- Hover-state screenshot diff on primary nav/button
- Scroll-state screenshot SSIM at `0%`, `25%`, `50%`, `75%`, `100%`
- Broken images & runtime console error count in clone
- Post-export Figma rect verification (`figma-export-report.json`, `|dx| > 1px` / `|dy| > 1px`)

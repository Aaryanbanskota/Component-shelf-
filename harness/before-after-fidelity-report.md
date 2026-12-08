# Component Shelf Userscript v1 → v2.0.0 Before / After Fidelity Report

Verified run timestamp: `2026-12-08T14:45:39.635Z`
Source dataset: [`harness/fidelity-matrix-report.json`](./fidelity-matrix-report.json) and [`harness/fidelity-matrix-report.md`](./fidelity-matrix-report.md)

## 1. Architectural Before / After Comparison

| Dimension | v1.x (Before) | v2.0.0 (After) |
|---|---|---|
| **Userscript Architecture** | Monolithic single file (`scripts/component-shelf-capture.user.js`), `@run-at document-idle`, no `@author`, esbuild `var`/linter friction | Modular TypeScript source under [`src/userscript/`](../src/userscript/) (`capture/`, `stabilize/`, `css/`, `dom/`, `assets/`, `animations/`, `export/`, `ui/`, `report/`) bundled via [`scripts/build.mjs`](../scripts/build.mjs) with `@author Aaryan Banskota`, `@run-at document-start`, `@require JSZip`, `@connect *` |
| **Pre-Capture Stabilization** | Single scroll pass without waiting for full animation completion or pointer hover clear, causing transient `translateY` / `scale` offsets in snapshots | `capture/hooks.ts` installs `WebGLRenderingContext` `preserveDrawingBuffer`, GSAP/ScrollTrigger traps, `IntersectionObserver` wrapper, and transition listeners at `document-start`; `stabilize/stabilizer.ts` waits for `document.fonts.ready` + `img.decode()` + network quiet, stops Lenis/Locomotive, warms up lazy scroll with RDP-sampled tracks, dispatches `mouseleave`, finishes WAAPI (`getAnimations()`), pauses GSAP after recording, and restores live page state |
| **Figma Snapshot & Text Geometry** | Element-box text bounds without per-line `Range.getClientRects()` or post-export verification | Per-line `Range.getClientRects()`, baked CSS `matrix()` transforms, separated `"Fixed overlays"` frame (skipping Auto Layout), excluded hidden / `opacity: 0` layers, stacking-context sorting, `TOP` vertical text alignment in [`src/websiteCapture/buildFigmaNodes.ts`](../src/websiteCapture/buildFigmaNodes.ts), and `figma-export-report.json` (`>1px` drift & missing font detection) |
| **Export as Code** | Not available | Full 4-tab UI (`[Snapshot] [Figma] [AI Spec] [Export Code]`) producing `index.html` + `styles.css` + `script.js` + `animations.json` + `fidelity-report.md` + `assets/` (`Static` & `Live` modes; `Code only`, `Code + assets ZIP`, `Assets only`), CSSOM + cross-origin `@import`/`@font-face` extraction, asset deduplication, blob preview iframe, and legal notice |
| **Verification** | Unit tests only | 10-site Playwright fidelity matrix ([`harness/verify-fidelity.mjs`](./verify-fidelity.mjs)) measuring multi-viewport SSIM, pixel diff %, text length parity, element box drift, broken clone images, console errors, scroll checkpoints, hover parity, and Figma `>1px` deviations |

---

## 2. Full 10-Site Matrix Results (`1440px` Primary + `390px` Mobile)

| Target | Category | 1440px SSIM | 1440px Pixel Diff | 390px SSIM | Text Parity (1440px) | Max Box Δ (1440px) | Broken Clone Imgs | Clone Errors | Figma >1px Devs | Self-Check Score |
|---|---|---:|---:|---:|:---:|---:|---:|---:|---:|---:|
| `01-component-shelf-local` | Scroll/Canvas/Rails | **98.47%** | 1.77% | **97.14%** | Δ-262ch (2936 vs 3198) | **0px** | 0 | 0 | **0** / 302 | 91/100 |
| `02-rec-framer-photos` | Framer | **86.23%** | 18.68% | 62.11% | **Exact** (1480/1480) | 60px | 0 | 1 | **0** / 314 | 90/100 |
| `03-nextjs-site` | Next.js | **98.39%** | 1.05% | **90.44%** | Δ-162ch (3848 vs 4010) | 1648px | 0 | 0 | **0** / 434 | 94/100 |
| `04-webflow-ix2` | Webflow IX2 | **92.37%** | 16.00% | 60.21% | Δ-193ch (5252 vs 5445) | **0px** | 1 | 0 | 10 / 1088 | 92/100 |
| `05-gsap-showcase` | GSAP+ScrollTrigger | **87.96%** | 7.98% | 65.87% | Δ-277ch (2266 vs 2543) | 32px | 0 | 15 | 4 / 713 | 94/100 |
| `06-nuxt-vue` | Vue/Nuxt | **88.53%** | 7.49% | 71.51% | Δ-235ch (5453 vs 5688) | 1369px | 1 | 0 | **0** / 991 | 94/100 |
| `07-wordpress-org` | WordPress | **88.85%** | 7.57% | 60.02% | Δ-95ch (3199 vs 3294) | 63px | 2 | 8 | **0** / 320 | 94/100 |
| `08-shopify-store` | Shopify | **51.73%** | 75.56% | 49.63% | Δ-1261ch (2902 vs 4163) | 1376px | 0 | 6 | **0** / 534 | 90/100 |
| `09-styled-components` | CSS-in-JS React | **96.30%** | 3.22% | **96.79%** | **Exact** (4972/4972) | 100px | 0 | 0 | 6 / 1194 | 90/100 |
| `10-webfonts-lazy`* | Lazy Fonts & Images | **98.14%** | 0.94% | **93.03%** | Δ-8ch (74 vs 82) | 688px | 0 | 1 | **0** / 10 | 91/100 |

\*`10-webfonts-lazy` (`https://unsplash.com/`) returned a minimal anti-bot/challenge page (`900px` tall, `74` chars of original text) to headless Chromium rather than the full photo feed.

---

## 3. Component Shelf Multi-Viewport Deep Dive (`01-component-shelf-local`)

| Viewport Width | SSIM | Pixel Diff % | Max Box Δ | Broken Clone Imgs | Clone Console Errors |
|---:|---:|---:|---:|---:|---:|
| `1920px` | **98.74%** | 1.63% | `dx=0px, dy=0px` | 0 | 0 |
| `1440px` | **98.47%** | 1.77% | `dx=0px, dy=0px` | 0 | 0 |
| `1024px` | **98.54%** | 1.75% | `dx=0px, dy=0px` | 0 | 0 |
| `810px` | **98.38%** | 1.73% | `dx=0px, dy=0px` | 0 | 0 |
| `390px` | **97.14%** | 2.89% | `dx=1px, dy=0px` | 0 | 0 |

Scroll & hover checks on `01-component-shelf-local` at `1440×900`:
- Scroll `0%`: SSIM **100.00%** (`pixelDiffPct: 0%`)
- Scroll `25%`: SSIM **98.77%** (`pixelDiffPct: 7.93%`)
- Scroll `50%`: SSIM **78.98%** (`pixelDiffPct: 25.58%`)
- Scroll `75%`: SSIM **68.78%** (`pixelDiffPct: 26.35%`)
- Scroll `100%`: SSIM **82.27%** (`pixelDiffPct: 22.90%`)
- Hover check: SSIM **98.45%** (`pixelDiffPct: 3.51%`)
- Figma snapshot report: **0 / 302 nodes** exceeded `1px` deviation.

---

## 4. Known Gaps & Failure Modes Observed

1. **Shopify Custom Elements & Runtime State (`08-shopify-store`, `allbirds.com`)**: `51.73%` SSIM (`75.56%` pixel diff, `6` console errors, `Δ-1261ch`). Stripping `<link rel="stylesheet">` / `<style>` inside `<body>` as well as `<head>` reduced clone console errors from `80` down to `6`, yet Shopify custom web components relying on live hydration scripts expand hidden navigation/mega-menu DOM content when those scripts are stripped in Static mode.
2. **Mobile Responsive Layout Drift on JS-Driven Layouts (`390px`)**: `02-rec-framer-photos` (`62.11%`), `04-webflow-ix2` (`60.21%`), `05-gsap-showcase` (`65.87%`), and `07-wordpress-org` (`60.02%`) show mobile pixel drift because the clone captures stabilized DOM structure at the desktop capture viewport (`1440px`) and replays responsive CSS rules without re-running site JS breakpoint listeners.
3. **Scroll-Driven Procedural Canvas / Rail Physics (`01-component-shelf-local` @ 50%–75% scroll)**: While static above-the-fold (`100.00%` at `0%` scroll) and full-page stabilized captures (`98.47%` at `1440px`) match closely, procedural `<canvas>` animations and scroll-scrubbed horizontal rails drop to `78.98%` (50%) and `68.78%` (75%) when scrolled in the static clone because procedural draw loops from original bundles are omitted in Static mode.
4. **External Script Dependencies & CORS Asset Fetches**: `05-gsap-showcase` reported `15` console errors and `07-wordpress-org` reported `8` console errors (with `2` broken clone images) in the exported static clone.
5. **Minor Figma Node >1px Deviations**: Observed `10 / 1088` on `04-webflow-ix2`, `4 / 713` on `05-gsap-showcase`, and `6 / 1194` on `09-styled-components`; all other 7 sites recorded `0` deviations over `1px`.

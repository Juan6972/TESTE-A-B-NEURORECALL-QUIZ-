# NEURORECALL

React + TypeScript landing page built with Vite. Requires Node.js 24 and npm.

Production URLs: Variant A uses `/a`; Variant B uses `/b`, configured in `vercel.json`. The existing `/`, `/quiz` and `/variante-b.html` URLs also work. The rewrites retain campaign query parameters.

```sh
npm ci
npm run dev -- --host 0.0.0.0
```

Production and validation:

```sh
npm run build
npm run preview
npm run lint
npm run typecheck
node --test tests/*.test.mjs
node scripts/prerender.mjs --check
```

`npm run build` first renders the current React App into `index.html` at build time. The header, complete package offer, hero, original SVG icons, and reserved video frame therefore paint from HTML with the inlined entry CSS, before the React chunk arrives. The client mounts the same layout in one commit; video resume decisions remain client-only. Run `npm run prerender` after changing the App to refresh the checked-in HTML shell.

Both variants show the full three-package offer, product images, prices and checkout buttons at the top of the page, before the video. Variant A then presents the VSL. Variant B presents the VSL followed by its eight-question quiz; completing the quiz still runs the existing preparation sequence. The checkout URLs, URL attribution and checkout telemetry remain enabled. React is a separate cached production chunk. Above-the-fold video loading is unchanged. Both HTML heads load UTMify Pixel `6ae9e2107d72b21d880aae9f`, linked in UTMify to Meta Pixel `2222600604970989`; the direct Meta installation is removed. URL attribution and checkout telemetry remain enabled.

Product images use static AVIF/WebP files and explicit dimensions. Variant A loads the package images eagerly at the top of the page. Variant B prioritizes the existing WebP files with AVIF alternatives and loads package images at page start; neither variant uses inline image data. Content-hashed image copies in `public/assets/` and Vite's hashed chunks receive a one-year immutable cache; legacy `/images/` URLs remain compatible with a one-day cache, while tracking loaders revalidate. Original artwork is retained in `assets/source-images/`, outside the public build. To regenerate the 256/512/768-pixel variants, hashed copies, React manifest, and standalone quiz image URLs, install Python Pillow with AVIF/WebP support and run:

```sh
python scripts/optimize-images.py
```

The page uses system fonts, so it makes no font downloads and needs no `@font-face` loading configuration. Tracking configuration and notes about the removed GTM integration are documented in [docs/tracking.md](docs/tracking.md).

Performance changes and audit conditions: [docs/performance.md](docs/performance.md).

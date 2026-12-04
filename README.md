# ShipYard

A product-catalog storefront built with Next.js and TypeScript.

- Live site: https://evangelinvarghese2008-cell.github.io/Ship-yard/
- Lighthouse Performance: 96/100 (mobile, Lighthouse 13.7.0, deployed site)

![Mobile Lighthouse report](./screenshots/lighthouse-mobile.png)

## Run locally

```bash
npm ci
npm run dev
```

## Build and validate

```bash
npm run lint
npm run build
```

The production build exports a static site to `out/` for GitHub Pages.

## What it does

Browse a product catalog and open individual product pages with responsive images, per-page metadata, and reviews loaded on demand.

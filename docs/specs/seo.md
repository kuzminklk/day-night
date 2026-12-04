# SEO and metadata

## Per-page metadata

- `generateMetadata` in `src/app/[locale]/layout.tsx` provides the default title,
  description, Open Graph and Twitter cards per locale.
- Each locale has its own 1200 × 630 social card in `public/og/og-{locale}.jpg`:
  the localized brand lockup, the service line and the site URL composed with the
  salon's illuminated-sign photograph. `pageMetadata()` and JSON-LD point at the
  card of the active locale.
- Each page provides its own title and description; the layout template appends
  the site name.
- Canonical URL is `/{locale}` or `/{locale}/{path}` on the production domain.
- `hreflang` alternates are emitted for `ru`, `be`, `en` plus `x-default`.

## Structured data

- One JSON-LD block per page from `src/lib/jsonld.ts`: `HomeGoodsStore` with the
  salon name, phone, postal address, Instagram profile and currency.
- No fabricated aggregate ratings, reviews or price ranges.

## Crawling

- `src/app/sitemap.ts` lists all locale routes.
- `src/app/robots.ts` allows everything and points at the sitemap.
- `src/app/manifest.ts` provides the web app manifest with the SVG icon plus
  192 px and 512 px PNG icons (`/icons/`).
- The eye icon is served as `/icon.svg`, `public/icons/icon-192.png`,
  `public/icons/icon-512.png`; `/favicon.ico` (16/32/48) and `/apple-icon.png`
  (180) are generated from the same artwork in `src/app/`.

## Acceptance criteria

- Every page has a unique title and description in all three locales.
- Canonicals and alternates resolve to the production domain, not localhost.
- JSON-LD validates and matches the visible content.
- Sitemap covers every prerendered route.

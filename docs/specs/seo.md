# SEO and metadata

## Per-page metadata

- `generateMetadata` in `src/app/[locale]/layout.tsx` provides the default title,
  description, Open Graph and Twitter cards per locale.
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
- `src/app/manifest.ts` provides the web app manifest.
- `/icon.svg` and `/apple-icon.png` are the favicons.

## Acceptance criteria

- Every page has a unique title and description in all three locales.
- Canonicals and alternates resolve to the production domain, not localhost.
- JSON-LD validates and matches the visible content.
- Sitemap covers every prerendered route.

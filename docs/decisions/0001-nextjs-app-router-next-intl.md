# 0001 — Next.js App Router with next-intl for the trilingual site

- Status: accepted
- Date: 2026-12-02

## Context

The site must be published in three languages (Russian as the primary language,
Belarusian and English), served fast from a CDN, statically rendered, and easy to
extend by several contributors working in parallel. The client needs a credible,
maintainable marketing presence rather than an application.

## Decision

Use Next.js 16 with the App Router, React 19 and TypeScript strict, and next-intl 4
for locale routing, translations and locale-aware navigation. Every content route
lives under `src/app/[locale]/…`; `localePrefix` is `always`, so the canonical URL
contains the locale (`/ru/collections/bamboo-wood`). `src/proxy.ts` runs the
next-intl middleware and redirects `/` to the default locale. All pages are
prerendered per locale.

## Consequences

- Truly static output for every locale; no runtime locale detection and therefore
  no cookie and no layout shift.
- Language switch is a plain link to the same path in another locale; every page
  can be shared and indexed.
- SEO metadata, canonical URLs and `hreflang` alternates are generated per locale.
- The team must keep the three message catalogues in sync; `pnpm check:i18n`
  enforces leaf-key parity.
- Next.js-specific deployment is required; Vercel is the natural target.

## Alternatives

- **Astro** — excellent static site generator, but the team already had a proven
  Next.js + next-intl setup in the sibling project and the client wanted room for
  future interactive features.
- **Static HTML with a hand-written i18n layer** — fewer dependencies but three
  copies of every page, no typed routing and no shared layouts.
- **Runtime locale detection with a cookie** — simpler URLs, but worse caching,
  worse SEO for minority languages and a stateful choice we do not need.

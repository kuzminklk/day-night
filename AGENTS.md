# AGENTS.md

## Goal

«День Ночь» («Day Night») is the website of a salon of curtains, curtain rods and
blinds in Volkovysk, Belarus. The site presents the salon's collections, real
installation photography and showroom, explains the ordering process and
converts visitors into calls to the salon. It is statically rendered: no backend,
no database, no analytics, no stored personal data, no posting forms.

The design language is an editorial, luxury-minimal interpretation of the
VORSE architectural-website reference: monochrome photography, oversized display
typography, hairline grids and generous whitespace. Every visitor chooses between
a day theme (white, black, sun-yellow) and a night theme (black, blue-violet) with
a blinds-style switcher.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- next-intl 4 for locale routing, metadata and message catalogues. Locales are
  `ru` (default), `be`, `en`; `localePrefix: 'always'`; no locale cookie.
- Hand-written CSS Modules and CSS custom properties. No Tailwind, no UI kit, no
  animation library.
- Playfair Display (display serif, normal + italic) and Manrope (UI and body)
  loaded through `next/font/google` at build time with Cyrillic subsets; no
  runtime font requests.
- `next/image` over real salon photography in `public/images/` (Instagram and
  client-supplied material); `sharp` is available for image preparation scripts.
- Vitest for pure logic and content contracts. No end-to-end framework.
- Deployment: Vercel, static prerender per locale.

## Commands

```bash
pnpm dev              # local development, / redirects to a locale
pnpm build            # production build for all locales
pnpm start            # serve the production build
pnpm typecheck        # tsc --noEmit
pnpm lint             # eslint .
pnpm check:i18n       # message parity across ru/be/en
pnpm test             # vitest run
pnpm check            # typecheck + lint + i18n + tests
pnpm format           # prettier --write .
pnpm format:check     # prettier --check .

NEXT_DIST_DIR=.next-qa pnpm build   # private build dir for parallel work
NEXT_DIST_DIR=.next-qa pnpm start -p 3205
```

Use a private `NEXT_DIST_DIR` and a private port whenever several agents or
builds share the workspace (the Lead uses `:3000`). The default dist directory is
`.next`; every `.next-*/` directory is git-ignored.

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian and English. Code,
comments, commits, README, AGENTS and all documentation are English. Russian is
the source: `messages/ru/` for UI strings and the Russian seeds in
`src/content/` for domain data. Every Russian key must have `be` and `en`
counterparts; never ship a partially translated locale. The brand is localised in running copy:
«День Ночь» in Russian, «Дзень Ноч» in Belarusian (the form used in the salon's
own Belarusian posts) and "Day Night" in English. The signage-style brand lockup is
localized for the active locale (ДЕНЬ / НОЧЬ, ДЗЕНЬ / НОЧ, DAY / NIGHT, with the
eyebrow «Салон» / «Салон» / "Salon" from `common.brand` and `common.logoEyebrow`);
the trilingual 404 keeps the Russian lockup as its fallback.
Belarusian is a first-class locale: posts and articles about the salon are
occasionally published in Belarusian, so the tone must be natural, not a
calque of Russian.

**Message catalogues are split per namespace.** Every file in
`messages/<locale>/` holds exactly one top-level namespace, e.g.
`messages/ru/home.json` -> `{ "home": { ... } }`. `src/lib/messages.ts` merges
the files for a locale at request time and rejects duplicate namespaces. This
keeps translation work of independent features in separate files. Own the
namespace files of your feature; do not edit another feature's namespace.

**Where content lives.** Interface copy goes into message namespaces. Structured
domain data (salon contacts, collection definitions, gallery items, Instagram
posts, image references) goes into `src/content/` and is read through the getters
in `src/content/index.ts` with the active locale. Do not hardcode user-facing copy
in components and do not duplicate facts between the catalogues and the content
modules.

**Facts are not invented.** Only publish facts present in `src/content/` and
`docs/content/sources.md`: the address (ул. Ленина 4, Волковыск), the phone
(+375 29 786 19 56), the UNP (590112702), the products and collections seen in
the salon's own Instagram material, and the salon's own claims about free
measurement, custom sizes, production and installation. Never invent a founding
year, awards, certifications, prices that are not in the content modules, opening
hours or reviews.

**Photography policy.** Real salon photography is the default, taken from the
salon's public Instagram account. Never hotlink Instagram CDN URLs: curated,
resized derivatives live under `public/images/`, with provenance and credits in
`docs/content/image-credits.md`. Alt text and captions are content data with all
three locales. Never caption a photo as showing something it does not show.

**Design system.** Reference design tokens only from `src/styles/tokens.css`
(including the media-ink family `--media-ink`, `--media-ink-muted`,
`--media-scrim` for text over photography);
never hardcode colours, font sizes, radii, spacings, shadows or motion durations.
Use the global utility classes from `src/styles/base.css` and the theme tokens
that flip through `[data-theme='light'|'dark']` on `<html>`. The theme switcher is
part of the header; never render a second one in page content.

**Structure.** One section per folder in `src/components/sections/` with a
`Component.module.css` next to it; layout components in
`src/components/layout/`; shared primitives in `src/components/ui/`; theme
machinery in `src/components/theme/`.

**Server/client split.** Server components by default. Add `'use client'` only
for interactive islands (mobile menu, locale switcher, theme switcher, gallery
filter/lightbox, reveal observer). Pass strings as props from server sections
rather than bundling whole catalogues into clients. Interactive islands must be
keyboard operable and restore focus. Motion primitives must guard
`prefers-reduced-motion` themselves.

**Accessibility.** Semantic landmarks (`header`, `nav`, `main`, `section`,
`footer`), exactly one `h1`, ordered heading levels, visible focus states,
keyboard-operable menu, filters, theme switcher and lightbox (Escape, arrow keys,
focus return), `alt` text for every meaningful image, `aria-hidden` on decorative
SVG, and `prefers-reduced-motion` support. Target WCAG 2.2 AA. Keep the skip link.

**Performance.** No new runtime libraries without asking the Lead. Prefer CSS and
tiny client components. Every image needs `width`/`height` (or `fill` inside an
aspect-ratio frame) and a correct `sizes` value. Keep the initial page light: no
third-party tags, no analytics, no external font requests at runtime.

**404 and unknown routes.** There is exactly one 404 document:
`src/app/global-not-found.tsx` (enabled by `experimental.globalNotFound`), because
the root layout lives in the `[locale]` dynamic segment and Next.js cannot compose
a route-level `not-found.tsx` there (ADR 0008). Do not add `notFound()` calls to
pages: generate every dynamic route parameter at build time and set
`dynamicParams = false` (as the collection route does), so unknown values become
unmatched routes. Never re-add a `[...rest]` catch-all page. The locale layout sets
`dynamicParams = false` so dotted root paths (`/favicon.ico`, `/contact.html`)
that bypass the locale middleware become unmatched routes instead of binding a
bogus locale.

**i18n and SEO.** Every visible change needs all three locales. Dates and prices
are formatted per locale (`src/lib/format.ts`); prices use the `BYN` currency
code. Metadata lives in `src/app/[locale]/layout.tsx` (per-locale title,
description, canonical, `hreflang` alternates, Open Graph, Twitter). Social cards
are per-locale, photography-free typographic day/night images in
`public/og/og-{locale}.jpg`, generated by `scripts/generate-og.py`; the eye icon
family (favicon, app icons, manifest icons) is generated from `src/app/icon.svg`. JSON-LD
`HomeGoodsStore`/`LocalBusiness` is generated in `src/lib/jsonld.ts`. Sitemap,
robots and manifest live in `src/app/`.

**External services and privacy.** The site only links out: `tel:`, Instagram,
Google Maps. External links open in a new tab with `rel="noopener noreferrer"`.
No cookies are set (the theme and the locale live in localStorage/URL only); no
personal data is collected or stored. Never add forms that post to a server
without a privacy review and an ADR.

**Licence.** Code is MIT (`LICENSE`); site copy and photography belong to the
salon and may not be reused. Keep the MIT copyright line when copying code.

**Git.** Small, descriptive English commits, one feature per commit, with the
trailers `Agent: DeepSeek Harness` and `Model: DeepSeek V4.1 Flash (Max)`.
Put effort/tier qualifiers in parentheses; `Orchestrator` is Antigravity-only and
is never added to DeepSeek Harness trailers.
Do not commit `.next*`, `node_modules`, `.pnpm-store`, `.env*`, local screenshots
or generated test output. Agent/model attribution belongs to the commit metadata,
README and documentation only — never put it into the website content, message
catalogues or application code. The repository is a submodule of
`kuzminklk/artificial-intelligence` at `web/day-night`.

## Documentation map

- `docs/specs` — behaviour and acceptance criteria: site structure, i18n,
  collections, gallery, theme switcher, accessibility, responsive layout.
- `docs/decisions` — architecture decision records (context, decision,
  consequences, alternatives).
- `docs/design` — reference analysis, visual language, typography, logo.
- `docs/content` — content provenance, image credits, open client questions.
- `docs/ops` — Vercel project, deployment runbook, rollback and troubleshooting.
- `docs/qa` — verification reports and screenshots.

Update the relevant spec and add an ADR when changing behaviour, content policy,
visual language or infrastructure.

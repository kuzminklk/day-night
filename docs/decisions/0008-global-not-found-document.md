# 0008 — Localized 404 through the global-not-found document

- Status: accepted
- Date: 2026-12-02

## Context

The root layout is defined in the top-level dynamic segment `app/[locale]/layout.tsx`
because the document language and the provider tree depend on the locale. Next.js
16 cannot compose a route-level `not-found` boundary when the root layout lives in
a top-level dynamic segment: `notFound()` and unmatched routes produced Next's
internal `__next_error__` document — an unstyled page with no localized copy for
crawlers and no-JavaScript visitors. QA reproduced it on `/ru/nope`,
`/be/nope` and `/ru/collections/bad-slug`.

## Decision

1. Enable `experimental.globalNotFound` in `next.config.ts` and provide
   `src/app/global-not-found.tsx`, a full document (html, body, fonts, global
   styles, no-flash theme script) with a trilingual 404: brand lockup, the 404
   headline and one entry point per locale.
2. Delete the `[locale]/[...rest]` catch-all page: unknown paths under a locale are
   unmatched routes and are rendered by the global document.
3. Mark the collection route `dynamicParams = false` so an unknown collection slug
   is also an unmatched route. Only the four generated collections exist, so no
   dynamic 404 path can reach broken route-level rendering.
4. Remove `[locale]/not-found.tsx`. There is exactly one 404 document for the site.
5. Set `dynamicParams = false` on the locale layout as well: dotted single-segment
   root paths (e.g. `/favicon.ico`, `/contact.html`) skip the locale middleware
   because of its `.*\..*` matcher, and without the guard they bound the first
   segment as a bogus locale and crashed the home page. A real
   `src/app/favicon.ico` serves the browser icon at the conventional path.
5. Keep every generated route statically prerendered; no request headers are read
   in the root layout, so the 404 fix does not make pages dynamic.

## Consequences

- Every unknown URL returns HTTP 404 with styled, localized (trilingual) content,
  with and without JavaScript.
- Adding a content route with dynamic segments requires either generating all
  parameter values at build time or adding an explicit in-page empty state; calling
  `notFound()` from a page is not supported in this architecture.
- The global 404 intentionally offers three locale links instead of guessing the
  language of an unmatched URL.
- The 404 document duplicates the font setup and global stylesheet imports by
  design (it must bypass the locale layout); `src/lib/fonts.ts` keeps both in sync.

## Alternatives

- **Route-level `not-found.tsx`** — broken in this layout structure in Next 16.4.6
  (renders `__next_error__`).
- **Root layout without the locale segment** — the document `lang`, metadata and
  provider tree would lose their locale-specific values at build time.
- **Client-side redirect for unknown slugs** — hides the error and returns 200 to
  crawlers; rejected.

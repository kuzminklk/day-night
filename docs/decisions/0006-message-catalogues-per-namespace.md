# 0006 — Message catalogues split per namespace

- Status: accepted
- Date: 2026-12-02

## Context

Three locales must be translated in parallel with page implementation, by
several agents/contributors working in the same repository. A single
`messages/ru.json` per locale would make every contributor edit the same file and
create constant merge conflicts.

## Decision

- One JSON file per namespace and locale: `messages/<locale>/<namespace>.json`,
  containing exactly one top-level key (`{"home": {…}}`).
- `src/lib/messages.ts` reads the directory, merges the files and rejects
  duplicate namespaces at request/build time.
- Namespaces are owned by feature: `common`, `nav`, `meta`, `a11y`, `theme`,
  `footer` are shared; `home`, `collections`, `gallery`, `about`, `contacts` belong
  to their pages.
- `scripts/check-i18n.mjs` enforces identical leaf-key trees across locales.

## Consequences

- Parallel work on separate features touches separate files.
- Adding a namespace means adding one file per locale; the check fails loudly if
  a locale is forgotten.
- The merge is a cheap filesystem read executed per request config; Next.js
  prerenders every page, so the cost is paid at build time.

## Alternatives

- **One monolithic catalogue per locale** — simplest to load but guarantees
  conflicts and makes review harder.
- **One catalogue per page with nested objects in a single file** — still one
  file per locale; conflicts remain.
- **A translation service at runtime** — unnecessary for three static locales.

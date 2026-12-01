# 0007 — Committed image derivatives from Instagram photography

- Status: accepted
- Date: 2026-12-02

## Context

The only real photography of the salon's work is on Instagram. Instagram's CDN
URLs are signed, expire and would leak third-party requests; the originals are
large phone photos (up to 2800 px on the long edge).

## Decision

- Capture selected photos from the salon's public posts, resize the long edge to
  1400 px (1800 px for the two hero photographs) and re-encode as progressive
  JPEG at quality 82. Commit the derivatives under `public/images/`.
- Keep a registry of every derivative with its intrinsic dimensions in
  `src/content/images.ts`; components read dimensions from there so `next/image`
  can reserve layout space.
- Record provenance per file in `docs/content/image-credits.md`.
- Let `next/image` generate AVIF/WebP renditions from the committed JPEGs.

## Consequences

- No external image requests at runtime; the site works offline and on Vercel
  without Instagram availability.
- Repository grows by ~6.5 MB, acceptable for a marketing site.
- Replacing a photo requires updating: the derivative, the credits table and, if
  the set changes, the registry.

## Alternatives

- **Hotlink Instagram CDN URLs** — expiring signed URLs, third-party requests,
  no control over renditions. Rejected.
- **Remote image loader with `next/image`** — still depends on Instagram and
  requires `remotePatterns` for a CDN we do not control.
- **Store originals** — repository bloat with no visual benefit.

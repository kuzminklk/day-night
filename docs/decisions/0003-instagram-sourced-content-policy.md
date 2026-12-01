# 0003 — Instagram-sourced content and "no invented facts" policy

- Status: accepted
- Date: 2026-12-02

## Context

The salon has no website copy of its own. Its public Instagram profile is the
only first-party source: biography, contacts, product names, claims and
photography. Generic marketing copy written without the client would invent
history, awards, prices and reviews, which is unacceptable for a real business.

## Decision

- Capture the public profile and its recent posts, then use only facts that
  appear in that material: address, phone, UNP, product families, production
  times, sizes, the free measurement with samples.
- Do not publish prices (Instagram offers are seasonal and one-off), opening
  hours, founding year, awards or reviews.
- Every claim on the site must be traceable in `docs/content/sources.md`.
- Photography is the salon's own; derivatives are committed under
  `public/images/` and each file is credited to its source post in
  `docs/content/image-credits.md`. Instagram CDN URLs are never hotlinked.
- Open questions are listed in `docs/content/sources.md` and must be answered by
  the client before those facts are added.

## Consequences

- The site is honest and defensible; it can be shown to the client immediately.
- Some sections (reviews, price list, team) are deliberately absent until the
  client provides material.
- Content updates follow the same rule: capture first, edit afterwards.

## Alternatives

- **Write plausible copy and ask the client to correct it later** — rejected: a
  real business must not be misrepresented, and invented prices are a legal risk.
- **Hotlink Instagram images** — rejected: URLs expire, break offline and leak
  third-party requests.

# Collections

## Index page `/{locale}/collections`

- Page hero: small uppercase kicker, oversized display title, lead paragraph.
- Four collection rows in display order 01–04: `bamboo-wood`, `roller-blinds`,
  `plisse`, `curtain-rods`. Rows alternate media left/right on large screens and
  stack on mobile.
- Each row: index number, media (photo if the collection has one; otherwise a
  typographic hairline block), title, tagline, short description and a link to the
  collection page.
- An "also in the salon" strip lists products without a dedicated collection:
  roman blinds, «Исотра» cassette blinds, vertical blinds, home textiles (bed
  linen, pillows, blankets) and roller-blind repair.

## Collection page `/{locale}/collections/{slug}`

- Hero: title, tagline, index, and the collection picture (photo hero or
  typographic hero for `curtain-rods`).
- Description, product list, four features in an editorial two-column layout,
  verified facts table (label → value).
- Related work strip: gallery photos filtered by the collection category mapping;
  the strip is omitted when there are no photos.
- Call-to-action band: phone link and the free-measurement promise.

## Rules

- Content comes from `src/content/collections.ts`; pages do not duplicate it.
- No prices. Every fact is traceable to `docs/content/sources.md`.
- Unknown slugs are unmatched routes (the route sets `dynamicParams = false`) and
  return the trilingual global 404 document with HTTP 404.
- All routes are statically generated for all locales × collection slugs.

## Acceptance criteria

- Every collection page exists in three locales and is prerendered.
- The curtain-rods collection renders without photography and still looks
  intentional.
- Collection links from the home page and the collections index resolve.

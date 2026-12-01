# Gallery

## Data

- `src/content/gallery.ts` holds the curated works, each with an image from
  `src/content/images.ts`, a category, localized title/caption/alt text and,
  where known, the source Instagram shortcode.
- Categories: `bamboo-wood`, `roller-blinds`, `plisse-skylight`, `details`.
- Captions describe what the photograph actually shows.

## Page

- Page hero: kicker, display title, lead, total count.
- Filter row: "All" plus one chip per category. Chips are buttons with
  `aria-pressed`; filtering happens instantly on the client without a page reload
  and without changing the URL.
- Grid: editorial mosaic of varying aspect ratios; on mobile a two-column grid.
  Each work shows an index label, title and a subtle category caption.
- Opening a photo shows the lightbox.

## Lightbox

- A labelled modal dialog rendered above the page, with the photograph, caption,
  category, counter ("3 / 20") and a link to the source Instagram post when
  available.
- Keyboard: Escape closes, ArrowLeft/ArrowRight navigate, focus is trapped while
  open and returned to the photo button that opened it.
- The page behind is scroll-locked; closing restores the scroll position.
- Reduced motion: no cross-fade or zoom animation.

## Acceptance criteria

- Every gallery item is reachable by keyboard and opens the lightbox.
- Filters always show at least the "All" state and never hide the active filter.
- No layout shift when images load; lazy loading below the fold.
- All three locales have titles, captions and alt text for every item.

# Accessibility

Target: WCAG 2.2 AA for every page in every locale and both themes.

## Semantics

- Landmarks: one `header` with `nav`, one `main` with `id="main"`, `section`
  elements with accessible names via headings, one `footer`.
- Exactly one `h1` per page; heading levels are ordered.
- The skip link is the first focusable element and points at `#main`.
- Links that open a new tab say so in an accessible way and use
  `rel="noopener noreferrer"`.
- Decorative SVG is `aria-hidden="true"`; icon-only buttons have `aria-label`.

## Keyboard

- The theme switcher is a `switch` role button: Enter/Space toggles it.
- The mobile menu opens with a button, moves focus into the menu, closes on
  Escape, and returns focus to the trigger.
- The gallery filter chips are buttons with `aria-pressed`; arrow keys move
  between chips where implemented.
- The lightbox is a labelled dialog with arrow-key navigation, Escape to close,
  a focus trap while open, and focus return to the photo that opened it.

## Visual

- Text contrast ≥ 4.5:1, large display text ≥ 3:1 in both themes; the yellow
  accent is never used for small text on white and never with white text.
- Focus is always visible (`:focus-visible` ring in the accent colour).
- Information is never conveyed by colour alone.
- Content remains readable at 200 % zoom and with `prefers-color-scheme`.

## Motion

- Every animation and transition is reduced to near-zero under
  `prefers-reduced-motion: reduce`; the theme switch still changes theme but
  without the slat wipe.
- No autoplaying motion that cannot be paused, except a decorative marquee that
  stops under reduced motion.

## Acceptance criteria

- Keyboard-only traversal reaches every action, with visible focus and no traps.
- Axe-style checks report no serious violations; manual screen-reader pass over
  the home page and the lightbox.
- Both themes meet contrast requirements.

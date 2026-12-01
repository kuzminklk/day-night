# Responsive layout

## Breakpoints

The layout is fluid with a handful of meaningful breakpoints:

| Name | Width | Behaviour |
| --- | --- | --- |
| `sm` | < 640 px | Single column, stacked sections, compact type, hamburger menu |
| `md` | 640–1023 px | Two-column grids, inline navigation where it fits |
| `lg` | 1024–1439 px | Full editorial grid, alternating collection rows, sticky header |
| `xl` | ≥ 1440 px | Wider gutters, larger display type, full-bleed media |

## Grid and rhythm

- Container max width and gutter come from `--container` and `--gutter` tokens.
- Section vertical rhythm uses `--section-y`; the editorial grid is a 12-column
  grid with asymmetric spans.
- Full-bleed media breaks out of the container on purpose, never accidentally.

## Mobile specifics

- Header collapses to wordmark + menu button + theme switch; the menu is a
  full-screen overlay with navigation, language switcher and phone.
- Collection rows stack: image above text, index numbers inline.
- Gallery becomes a two-column mosaic; the lightbox is full-screen with a
  caption bar.
- Tap targets are at least 44 × 44 px.

## Acceptance criteria

- No horizontal scrolling at 320 px, 768 px, 1024 px, 1440 px and 1920 px.
- Display type never overlaps content or clips at 200 % zoom.
- The header remains usable and does not cover anchor targets.

# Reference analysis — VORSÉ luxury real-estate website

Analysis of the art direction referenced by the client:
[VORSÉ — Luxury Real Estate & Architectural Website](https://www.behance.net/gallery/248872645/VORSE-Luxury-Real-Estate-Architectural-Website)
(Behance case study). This document extracts reusable layout, type, image and
motion decisions for «День Ночь»; it is not a brief to copy the reference.

## 1. Source and method

- The Behance page itself is behind Cloudflare; the project's design screenshots
  were captured for the team at `/tmp/ref/00…28` and a contact sheet at
  `/tmp/shots/ref_sheet.jpg`. The case-study slides are 1400 px wide; the desktop
  site is presented inside a _site frame_ of **906 px** (64.7 % of the slide), so
  the reference is a ~1440 px design scaled to 63 % for presentation.
- Formats were normalised for inspection (`file` shows the `.jpg` captures are
  actually WebP). Animated GIFs were sampled into 4×3 frame sheets to read the
  motion.
- Colour values were sampled from the images with PIL; type sizes are cap-height
  measurements taken from 2× crops of the original screenshots. All figures below
  are therefore _measured proportions of the 906 px site frame_, not guesses.
  Where a number is converted to a 1440 px design, it is marked "≈ @1440".

## 2. What the reference is

A dark, near-monochrome editorial presentation for a fictional high-end real
estate platform ("private elevated" — _a curated collection of spaces crafted for
those who choose design, location and quiet above all else_). The product is
private residences; the design sells **stillness and light**, not square metres.
Every screen is a full-bleed monochrome photograph, oversized typography and
hairline rules on deep black. The case-study slides themselves (tiny spec-sheet
labels, page numbers, hairline frame lines) are part of the visual language and
are reused in the site design.

## 3. Observed system

### 3.1 Canvas, grid and rhythm

| Observation                                     | Measured value                                                      | Equivalent @1440        |
| ----------------------------------------------- | ------------------------------------------------------------------- | ----------------------- |
| Site frame inside the case-study slide          | 906 px of 1400 px                                                   | 1440 px design          |
| Content inset from the frame edge               | 4.3 % of frame width                                                | ≈ 62 px                 |
| Hero aspect ratio                               | 906 × 506 px, ≈ 1.79 : 1                                            | full-bleed, ~50 vw tall |
| Hero heading block                              | two lines, ~45 % of hero height                                     |                         |
| Selected-project grid                           | asymmetric two columns: **55.6 % / 34.1 %** with a **1.8 %** gutter | 800 / 490 / 26 px       |
| Vertical offset between the two project cards   | 21 % of frame width                                                 | ≈ 300 px                |
| One "explore" list row                          | 14.1 % of frame width incl. rule                                    | ≈ 203 px                |
| Gap between hero and the first numbered section | 15 % of frame width                                                 | ≈ 220 px                |
| Gap between numbered sections                   | 13–17 % of frame width                                              | ≈ 190–250 px            |

The grid is **not** a visible 12-column grid: it is two or three hand-placed
columns with deliberate vertical offsets, always aligned to the 4.3 % content
margin on the left. The whitespace is the layout — gaps are as large as whole
sections elsewhere.

### 3.2 Typography

- Typeface: **Lato** (case-study typography slide: 3 weights — Regular, Light and
  Light Italic, by Łukasz Dziedzic, 2010). No serif on the site; the only serif
  is the small footer/logotype (VORSÉ).
- Hero display: ≈ 23 % of frame width per line (≈ **330 px @1440**), weight
  regular/light, leading ≈ 0.9, two lines with the **second line indented by
  ≈ 27 %** of its own width and set in a **muted grey** while the first line is
  paper white. This two-tone, staggered headline is the reference's signature.
- Section headers: giant index ("01") in a light weight at a muted grey, with the
  heading ("selected", "explore", "story", "press") below it in the same optical
  size or slightly larger (cap height ≈ 5–6 % of frame width, ≈ **75–87 px
  @1440**). The number is set on its own line and slightly overlaps the heading's
  line box, so the pair reads as one block.
- Navigation: five items, ≈ 0.9 % of frame width (≈ **12–13 px @1440**),
  uppercase, tracked ≈ 0.12 em, right-aligned; the active item is underlined with
  a hairline. Wordmark is a small serif lockup with a 5 px sans sub-label.
- Body: small (≈ 13 px @1440), narrow columns of 220–300 px (24–33 % of frame),
  leading ≈ 1.5–1.6, colour ≈ 60–65 % grey.
- Micro-labels over photography: uppercase, tracked **0.3–0.35 em** ("SIGNATURE",
  "EXCLUSIVE", "LIMITED"), alpha white, placed inset from the image corner.
- Numbers and meta rows: "540 m² · 5 Beds", "From: $19.5M" — tiny labels, values
  at one or two steps up; tabular, tightly packed at the image's lower edge.

### 3.3 Colour and imagery

- Base: page **#090909**, artboards **#000000**; the light content variant is
  **#e8e8e8** (warm-neutral grey, not white); the type-spec slide uses #cccccc.
- Photography: **strictly monochrome**, high contrast, crushed blacks, printed on
  full-bleed. No duotone, no tint, no grain overlay visible at this scale.
- Text over photography: pure white or grey with no scrim; images are chosen so
  that a dark area sits under the type. Where a scrim is needed it is a subtle
  bottom-up black gradient.
- Muted greys measured on black: headings #fff, secondary ≈ #a9a9a9 (alpha white
  ~0.65), indices ≈ #4b4b4b (alpha white ~0.29), hairlines ≈ rgba(255,255,255,
  0.1–0.15), on light panels the values are inverted (#0b0b0b on #e8e8e8).
- There is **no accent colour at all** — the only "colour" is light.
- Image frames: thin white hairlines, square corners; mobile screens are shown in
  thin device frames; small cards have no padding, the photo is the card.

### 3.4 Components and page patterns

- **Hero** — full-bleed photo, transparent header inside it, two-line two-tone
  display, tiny paragraph in a narrow column, outlined pill CTA.
- **Numbered section header** — "01" (muted) above the title; left aligned.
- **Selected projects** — two photo cards, different sizes and vertical offsets;
  each card has a tracked micro-label at the top, a title at the bottom left and
  a two-row meta block (surface, location, price "From:").
- **Explore list** — numbered rows (01–05) separated by full-width hairlines;
  rows are huge and mostly empty; the active row turns white, reveals a narrow
  portrait thumbnail over the row and a "SEE MORE" label with a long arrow rule.
- **Statement block** — a narrow column of small text, right-aligned in a sea of
  black, preceded by an image with a circular glass "Scroll" button.
- **Press** — logo marquee between two hairlines; two press cards separated by a
  vertical hairline, each with a tiny brand label, large title, one-line quote
  and a date at the bottom.
- **Contact** — the only light section: a #e8e8e8 inset panel on black with a
  giant muted "04" + "contact", two tiny contact blocks, floating micro-label
  form fields drawn as underlines only, a pill submit button, and a huge
  **rotated "© 2026 VORSÉ"** locked to the panel's right edge.
- **Detail page** — full-bleed bedroom photo; giant lowercase project title; a
  two-column intro with price at the right; "01 details" followed by a spec table
  whose values are giant and **fade progressively from bright to almost black**
  (1,092.65 m² → 1982 → 79.95 m²), separated by hairlines; a tiny "MORE DETAILS".
- **Map** — a custom monochrome map, full-bleed, with a single white location
  dot; phone UI on top.

### 3.5 Motion (from the animated captures)

- **Hero assembly** — the monochrome hero image is revealed as a set of vertical
  strips/tiles that fade in staggered, like curtains opening (GIF 11). This is
  already the "slats" idea; for a blinds salon it is the most valuable reference
  behaviour in the project.
- **Scroll reveal** — image cards fade/scale in with a long ease-out; a circular
  cursor ("loupe") follows the pointer over cards, with a small label inside.
- **Hover** — outline buttons fill with a circular sweep of black/white; list rows
  brighten and reveal a photo; a long arrow line grows next to "SEE MORE".
- **Image transitions** — slow cross-fades (0.6–1.2 s) with strong easing, no
  bounce, no parallax, no scroll-jacking.
- The presentation GIFs are silent and calm: motion clarifies state, it never
  entertains.

### 3.6 Mobile

Compact dark chrome: wordmark left, two-line hamburger right, no visible theme or
locale controls. Project cards are full-bleed; detail pages stack (hero, giant
title, body, thumbnails); the contact page is the same light panel as the desktop
version. Thin device frames with white hairlines are used for presentation only.

## 4. What we adopt

1. **Near-monochrome editorial restraint**, hairline rules, enormous whitespace
   and a single content margin.
2. **Oversized display type with two-tone two-line headlines** and a **second line
   indented** — in our system set in Playfair Display, the second line in italic.
3. **Giant numbered section headers** (`01`, `02`, `03` …) with the index in a
   technical sans and the title in the display serif.
4. **Asymmetric photo grids with vertical offsets** for collections, gallery and
   the about page; photo-as-card, no rounded corners, 1 px frames.
5. **Tracked micro-labels over photography**, tiny meta rows, and a "From:"-style
   label/value pair for facts (production time, materials, sizes).
6. **The numbered "explore" list** as the pattern for our collections index, with
   the inline thumbnail reveal on hover/focus.
7. **A light content panel on the dark page** for contacts — inverted in our
   night theme, where the panel becomes surface-dark.
8. **The slat/strip reveal** discovered in the hero animation — our theme
   switcher makes it the brand's signature transition.
9. **The rotated legal/copyright line** as a detail in the footer or contact panel.
10. The tiny **spec-sheet labels and page numbers** as a motif for section
    eyebrows ("01 — КОЛЛЕКЦИИ").

## 5. What we deliberately change

| Reference                           | «День Ночь»                                                                             | Why                                                                                                                                                 |
| ----------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Neo-grotesque display (Lato) only   | **Playfair Display** display + **Manrope** technical/body                               | A salon sells softness and craft; a high-contrast serif reads as luxury textile, and Playfair has a full Cyrillic/Belarusian set with a real italic |
| Strict black/white, no accent       | Sun-yellow (day) and blue-violet (night) accents, used sparingly                        | The brand is literally day/night; colour carries the concept and makes the theme switch meaningful                                                  |
| All photography monochrome          | Monochrome only for atmosphere/full-bleed; **catalogue photos in colour**               | The salon's product is warm bamboo/wood texture; grayscale would strip its selling point (client photo policy)                                      |
| Custom cursor, loupe, hover sweeps  | No custom cursor; a small set of purposeful transitions (reveal, hover rule, slat wipe) | Accessibility, performance, WCAG 2.2 AA target, mobile-first reality                                                                                |
| 10 px body copy, low-contrast greys | Body at 16–19 px fluid, muted text contrast ≥ 4.5:1                                     | Legibility, trilingual copy (Russian/Belarusian words are longer)                                                                                   |
| Property catalogue semantics        | Salon collections, works gallery, showroom and services                                 | Different domain; the same editorial shell                                                                                                          |
| Hover-only affordances              | Visible keyboard focus states, `aria-current`, 44 px targets                            | Accessibility                                                                                                                                       |
| Theme invisible (fixed black)       | User-controllable day/night theme, default from OS                                      | Brand concept; the blinds switcher is the signature component                                                                                       |
| Endless smooth scroll, heavy media  | Static prerender, CSS-only motion, reduced-motion guards                                | Performance budget, static hosting, no animation libraries                                                                                          |

## 6. Translation into our page types

- **Home**: full-bleed warm bamboo hero (colour) with a two-tone statement; a
  short salon intro in a narrow column; numbered collections index (pattern 6);
  three "selected works" cards (pattern 5); process/facts rows; showroom block;
  Instagram; CTA.
- **Collections / collection detail**: giant index + collection name; colour
  photos; facts as label/value table with hairline rules; product chips.
- **Gallery**: asymmetric masonry-like grid with mixed ratios; micro-labels
  (category, wood type) over photos; no custom cursor, focusable filters.
- **About**: statement block + two-column facts; monochrome showroom imagery for
  atmosphere; team/process.
- **Contacts**: contact panel with hairlines, address, phone, Instagram, map link
  (no forms — the site is static by policy).
- **Header/footer**: sticky hairline header, giant closing wordmark in the footer
  (this is where the reference's "© 2026 VORSÉ" vertical line becomes our
  oversized day/night wordmark).

Sources: Behance project page (title/description), screenshots `/tmp/ref/`,
contact sheet `/tmp/shots/ref_sheet.jpg`, motion frame sheets derived from
`/tmp/ref/*.gif`.

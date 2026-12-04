# Visual language — «День Ночь» (Day Night)

The art direction for the salon's website: an editorial, luxury-minimal
interpretation of the VORSÉ reference (see `reference-analysis.md`), built around
one idea — **day and night, light and dark, controlled by blinds**.

## 1. Concept

A salon of curtains, rods and blinds does one thing: it **controls light**. The
site turns that into its identity.

- **Day** — paper white, black ink, sun-yellow accent. Morning light through
  linen; the showroom at noon.
- **Night** — near-black with a blue-violet cast, off-white ink, blue-violet
  accent. Evening light through bamboo blinds; the lit showroom window.
- **The blinds motif** — horizontal slats recur as the divider rule, the image
  frame, the section index underline, the mobile menu icon and the theme
  switcher. The switch animates a full-screen blind closing over the page, the
  theme swaps behind it, and the blind retracts.

Nothing else. No gradients (except photo scrims), no glassmorphism, no drop
shadows on content, no rounded "app" cards, no icon families that fight the type.

## 2. Principles

1. **Restraint over decoration.** One accent, one image treatment per context,
   one typeface pairing. If an element does not carry information or atmosphere,
   it is removed.
2. **Scale contrast.** Tiny tracked labels (11–12 px) next to oversized display
   type (64–224 px). The gap between the two sizes is the editorial voice.
3. **Light is the material.** Themes are not "dark mode" but two times of day;
   photography, accent and type weight shift together.
4. **Photography is the product.** Warm bamboo and textile photography stays in
   colour in catalogue contexts; monochrome is reserved for atmosphere.
5. **Motion = light modulation.** Transitions behave like blinds: a wipe, a
   reveal, a rule drawing in. Never bounce, never entertain.

## 3. Colour system

All colour comes from the tokens in `src/styles/tokens.css`; components never
hard-code hex values. The theme flips through `[data-theme='light'|'dark']` on
`<html>`; the pre-paint script in `ThemeScript.tsx` sets it.

### 3.1 Day theme (default, light)

| Token                                | Value                                                               | Role                                                                      |
| ------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `--bg`                               | `#faf9f5`                                                           | page / paper white                                                        |
| `--surface`                          | `#ffffff`                                                           | raised cards, panels, matted frames                                       |
| `--surface-alt`                      | `#f1efe7`                                                           | alternate bands, image placeholders                                       |
| `--surface-inverse`                  | `#0b0b0a`                                                           | inverted panel (dark block in light theme)                                |
| `--ink`                              | `#0b0b0a`                                                           | primary text / near-black ink                                             |
| `--ink-muted`                        | `#5d5a52`                                                           | body copy, secondary text (7.5:1 on `--bg`)                               |
| `--ink-faint`                        | `#6f6a5f`                                                           | labels, meta, section indices (5.1:1 on `--bg`, 4.7:1 on `--surface-alt`) |
| `--ink-inverse`                      | `#faf9f5`                                                           | text on `--surface-inverse`                                               |
| `--border`                           | `rgb(11 11 10 / 12%)`                                               | hairline rules                                                            |
| `--border-strong`                    | `rgb(11 11 10 / 26%)`                                               | framed controls, emphasised rules                                         |
| `--accent`                           | `#f2c200`                                                           | sun yellow: focus dashes, active rule, CTA hover                          |
| `--accent-strong`                    | `#8a6d00`                                                           | accent as text/underline on light (5.7:1)                                 |
| `--accent-soft`                      | `#fbf3d3`                                                           | tinted wash behind hover states                                           |
| `--accent-contrast`                  | `#0b0b0a`                                                           | text/icon on `--accent` — **never white on yellow**                       |
| `--accent-rgb`                       | `242 194 0`                                                         | for `rgb(var(--accent-rgb) / …)`                                          |
| `--focus-ring`                       | `#0b0b0a`                                                           | focus outline                                                             |
| `--overlay`                          | `rgb(11 11 10 / 55%)`                                               | scrims, overlays                                                          |
| `--image-tint`                       | `rgb(11 11 10 / 18%)`                                               | optional tint over atmosphere photos                                      |
| `--media-ink`                        | `#ffffff`                                                           | text/icons over full-bleed photography                                    |
| `--media-ink-muted`                  | `rgb(255 255 255 / 78%)`                                            | secondary text over full-bleed photography                                |
| `--media-scrim`                      | `linear-gradient(to top, rgb(0 0 0 / 58%) 0%, rgb(0 0 0 / 0%) 72%)` | bottom-up scrim for captions over photos                                  |
| `--header-bg`                        | `rgb(250 249 245 / 88%)`                                            | sticky header surface (blurred)                                           |
| `--selection-bg` / `--selection-ink` | `#f2c200` / `#0b0b0a`                                               | text selection                                                            |
| `--shadow-soft` / `--shadow-lift`    | two soft long shadows                                               | floating panels only                                                      |

### 3.2 Night theme (dark)

| Token                                | Value                                                               | Role                                                     |
| ------------------------------------ | ------------------------------------------------------------------- | -------------------------------------------------------- |
| `--bg`                               | `#07070c`                                                           | near-black page with a blue-violet cast                  |
| `--surface`                          | `#0d0c14`                                                           | elevated surfaces                                        |
| `--surface-alt`                      | `#12111d`                                                           | alternate bands                                          |
| `--surface-inverse`                  | `#faf9f5`                                                           | inverted panel                                           |
| `--ink`                              | `#f4f2ff`                                                           | off-white ink                                            |
| `--ink-muted`                        | `#a8a2c6`                                                           | body copy (8.9:1 on `--bg`)                              |
| `--ink-faint`                        | `#8a84a2`                                                           | labels, meta (5.7:1 on `--bg`, 5.3:1 on `--surface-alt`) |
| `--ink-inverse`                      | `#0b0b0a`                                                           | text on `--surface-inverse`                              |
| `--border`                           | `rgb(244 242 255 / 14%)`                                            | hairlines                                                |
| `--border-strong`                    | `rgb(244 242 255 / 30%)`                                            | framed controls                                          |
| `--accent`                           | `#7b6bff`                                                           | blue-violet accent; dark text on it (5.0:1)              |
| `--accent-strong`                    | `#b3a6ff`                                                           | accent as text/underline on dark (9.2:1)                 |
| `--accent-soft`                      | `#1a1533`                                                           | deep blue-violet surface tint                            |
| `--accent-contrast`                  | `#0b0b0a`                                                           | text/icon on `--accent`                                  |
| `--accent-rgb`                       | `123 107 255`                                                       | for alpha mixing                                         |
| `--focus-ring`                       | `#f4f2ff`                                                           | focus outline                                            |
| `--overlay`                          | `rgb(7 7 12 / 72%)`                                                 | scrims                                                   |
| `--image-tint`                       | `rgb(7 7 12 / 40%)`                                                 | tint over atmosphere photos                              |
| `--media-ink`                        | `#f4f2ff`                                                           | text/icons over full-bleed photography                   |
| `--media-ink-muted`                  | `rgb(244 242 255 / 72%)`                                            | secondary text over full-bleed photography               |
| `--media-scrim`                      | `linear-gradient(to top, rgb(0 0 0 / 62%) 0%, rgb(0 0 0 / 0%) 72%)` | bottom-up scrim for captions over photos                 |
| `--header-bg`                        | `rgb(7 7 12 / 88%)`                                                 | sticky header surface                                    |
| `--selection-bg` / `--selection-ink` | `#7b6bff` / `#f4f2ff`                                               | text selection                                           |

### 3.3 Colour rules

- **Accent is a spice, not a paint.** Use it on ≤ 5 % of any view: a kicker rule,
  the active nav underline, the current section marker, a primary button's hover,
  the theme switch. Never as a large background in body content.
- **Yellow never carries white text**; `--accent-contrast` is ink black. The same
  rule applies to the violet accent (dark text, `--accent-contrast`).
- Accent as _text_ must use `--accent-strong` (AA on both themes).
- Text hierarchy: `--ink` for headings and key values, `--ink-muted` for running
  text and captions, `--ink-faint` for labels/meta only (never for sentences).
  Both muted tokens are AA-safe on `--bg`, `--surface`, `--surface-alt` and
  `--accent-soft`; do not lighten them for aesthetics.
- **Hairlines, not boxes.** Separate blocks with `--border` rules; use
  `--border-strong` only on interactive frames.
- No shadows on content; only floating panels (menu, tooltips) may use
  `--shadow-soft`/`--shadow-lift`.
- No colour transitions on theme change: the blind wipe hides the swap. Widgets
  may transition colour on hover only.
- `--image-scrim` is a legacy alias of `--media-scrim`; new code uses the media
  tokens.

## 4. Typography (summary — details in `typography.md`)

- Display: **Playfair Display** (`--font-display`), weights 400–600 plus the
  italic; high-contrast serif, used for hero statements, section titles, card
  titles and the wordmark.
- Technical/body: **Manrope** (`--font-body`), weights 300–700; used for body
  copy, labels, navigation, buttons, indices and numbers.
- The pairing is deliberate: serif = the salon and its fabrics; sans = the
  measuring tape, the catalogue, the schedule.
- Every display heading has a **two-tone option**: first line `--ink`, second
  line `--ink-muted`, second line in italic. Use at most once per page.

Type roles:

| Role                   | Tokens                                                  | Class                    |
| ---------------------- | ------------------------------------------------------- | ------------------------ |
| Hero statement         | `--fs-display-xl`, `--lh-display`, `--tracking-display` | `.display-xl`            |
| Page/hero heading      | `--fs-display`                                          | `.display`               |
| Section statement      | `--fs-statement`                                        | `.statement`             |
| Section title          | `--fs-h2`                                               | `.section-title` or `h2` |
| Sub-heading            | `--fs-h3`                                               | `h3`                     |
| Lead paragraph         | `--fs-lead`                                             | `.lead`                  |
| Body                   | `--fs-body`, `--lh-body`                                | `body` / `p`             |
| Small print            | `--fs-small`                                            | `.label`, footer         |
| Section index ("01")   | `--fs-index`, Manrope 300, `--ink-faint`                | `.section-index`         |
| Eyebrow / kicker       | `--fs-label`, tracked 0.18 em                           | `.kicker`                |
| Micro label over photo | `--fs-label`, tracked 0.32 em                           | `.label.label--wide`     |

## 5. Layout and spacing

### 5.1 Grid and container

- `--container: 90rem` (1440 px) with `--gutter: clamp(1.25rem, 4vw, 4.5rem)`
  (20–72 px). All full-width content sits in `.container`.
- Reading width: `--container-narrow: 56rem`; paragraphs additionally capped by
  `--measure: 62ch`.
- Internal layout is a **12-column grid** with `--grid-gap:
clamp(0.75rem, 1.6vw, 1.5rem)` applied per section with CSS Grid. The reference
  asymmetric pattern (wide card 7 cols, narrow card 4 cols, 1 col gap) is the
  house layout for editorial photo pairs.
- Breakpoints (mobile-first, `min-width` unless noted): 24 rem (384 px) compact
  phone tweaks, 48 rem (768 px) tablet, 64 rem (1024 px) full header/nav and the
  two-column footer, 80 rem (1280 px) phone number in header, 90 rem (1440 px)
  container cap.

### 5.2 Vertical rhythm

- `--section-y: clamp(4.5rem, 9vw, 9rem)` (72–144 px) is the default section
  padding; use `.section` and optionally `.section--tight`.
- Inside a section: 8 → 16 → 24 → 32 → 48 px between label, title, body and
  action; use `--space-*` only.
- **Whitespace is content.** An editorial section may be 60–80 % empty; the
  reference separations of 13–17 % of the viewport width are the model.
- First section under the sticky header must account for `--header-h`
  (68 px mobile / 80 px desktop) via padding, not margin, so hairline rules stay
  aligned.

### 5.3 Spacing tokens

`--space-1` 4 px · `--space-2` 8 px · `--space-3` 12 px · `--space-4` 16 px ·
`--space-5` 24 px · `--space-6` 32 px · `--space-7` 48 px · `--space-8` 64 px ·
`--space-9` 96 px · `--space-10` 128 px · `--space-11` 160 px.

## 6. Shape, borders, z-index

- `--radius-sm: 2px` — image frames, inputs, small controls; the house default.
- `--radius-md: 8px` — popovers, menu panel edges when needed.
- `--radius-lg: 18px` — large sheets only.
- `--radius-pill: 999px` — pills: buttons, theme switch, mobile menu trigger.
- `--border-width: 1px`; `--rule` = `1px solid var(--border)`; `--rule-strong`.
- `--tap-target: 2.75rem` (44 px) is the minimum hit area for interactive
  controls on touch; text links inside running copy are exempt.
- Z-index: `--z-header: 100`, `--z-overlay: 200`, `--z-theme-wipe: 250`,
  `--z-modal: 400`, `--z-skip-link: 500`. The theme wipe is portalled above the
  header; the mobile menu panel sits _below_ the header (`calc(var(--z-header) -
1)`) so the close trigger stays clickable.

## 7. Photography direction

- **Catalogue and gallery photos stay in colour** (warm bamboo, wood, textiles —
  the palette is neutral precisely so these warm tones sing).
- **Atmosphere photos** (hero, full-bleed statements, the day/night diptych) are
  monochrome via `.image-frame--mono` / `.photo-mono`, which apply
  `--image-filter-mono`. The implemented split: the home hero and home concept
  diptych are `.photo-mono`; collection rows, gallery, Instagram and showroom keep
  their colour. Never desaturate a product-detail photo.
- Real salon photography only, served from `public/images/**` through
  `next/image`; never hotlink Instagram. Provenance and credits live in
  `docs/content/image-credits.md`.
- Images are framed with 1 px hairlines (`.image-frame`), square corners:
  - default ratio 4:5; modifiers `--square` 1:1, `--portrait` 3:4, `--tall` 2:3,
    `--landscape` 4:3, `--wide` 16:9; override with `--frame-ratio`.
  - `.image-frame--matted` adds a `--space-2` paper passe-partout.
  - hover/focus scales the image 1.03 over `--dur-slow`; reduced motion disables.
- Text over photos always uses the media tokens: `--media-ink` for primary
  captions/labels, `--media-ink-muted` for secondary lines and `--media-scrim`
  (via `.photo-scrim`) when the photograph needs a bottom-up gradient. Never
  hard-code `#fff`/`#ffffff` locally — `--media-ink` is near-white in both themes
  (#ffffff day, #f4f2ff night) so text matches the page's ink temperature.
  Tracked micro-labels sit 16–24 px inset. Do not put long Russian/Belarusian
  words over busy photo areas.
- Captions and alt text are content data in all three locales; never caption a
  photo as showing something it does not show.

## 8. Components

### 8.1 Global utilities (from `src/styles/base.css`)

Page and section authors build with these; class names are stable.

| Class                                                     | Behaviour                                                                                                                                            |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.container`                                              | max-width 1440, centred, gutter padding. `--narrow` 896 px, `--flush` no padding.                                                                    |
| `.section`                                                | `--section-y` padding block. `--tight`, `--flush-top`, `--flush-bottom`.                                                                             |
| `.display-xl`, `.display`, `.statement`, `.section-title` | Playfair display sizes with correct leading/tracking.                                                                                                |
| `.section-index`                                          | Giant Manrope light index number, tabular, `--ink-faint`.                                                                                            |
| `.lead`                                                   | 18–22 px muted lead paragraph, capped at `--measure`.                                                                                                |
| `.measure`                                                | max-width 62 ch.                                                                                                                                     |
| `.kicker`                                                 | Uppercase 11–12 px, 0.18 em tracked, with a 48 px accent slat rule before it (`--plain` removes the rule).                                           |
| `.label`                                                  | Micro-label: 11–12 px uppercase 0.18 em; `--wide` 0.32 em, `--accent`.                                                                               |
| `.hairline`                                               | 1 px `--border` top rule (`--strong`).                                                                                                               |
| `.btn`                                                    | Pill, 44 px min height, outlined. Variants: `.btn--primary` (ink fill, accent on hover), `.btn--accent`, `.btn--ghost`, sizes `.btn--sm`/`.btn--lg`. |
| `.link-underline`                                         | Rule that draws in from the left on hover/focus; `--static` keeps it visible; `--accent` colours it.                                                 |
| `.image-frame`                                            | 1 px framed photo with ratio modifiers and hover zoom (see §7).                                                                                      |
| `.photo-mono`, `.photo-scrim`                             | Atmosphere filters for full-bleed imagery; `.photo-scrim` applies `--media-scrim`.                                                                   |
| `.media-ink`, `.media-ink-muted`                          | Text over full-bleed photography (`--media-ink` / `--media-ink-muted`).                                                                              |
| `.reveal` (+ `.is-visible`)                               | Scroll-reveal state, armed by the `js` class; used by `Reveal.tsx`.                                                                                  |
| `.visually-hidden`                                        | Screen-reader-only text (labels for icon controls).                                                                                                  |
| `.no-scroll`                                              | Locks page scroll while the mobile menu is open.                                                                                                     |
| `.skip-link`                                              | Skip-to-content link, always available by keyboard.                                                                                                  |
| `.logo` / `.logo__*`                                      | Signage-style brand lockup; parents size it with `--logo-emblem`, `--logo-word-size`, `--logo-gap`, `--logo-lockup-width`, `--logo-secondary-size`.  |

### 8.2 Logo

- The lockup is rebuilt after the salon's real illuminated shop sign: a rising
  yellow sun above the words, a blue crescent with rays below, «САЛОН» as a
  micro-eyebrow and the fixed Russian wordmark ДЕНЬ / НОЧЬ. It replaced the
  earlier Playfair wordmark.
- Files: `docs/design/logo.svg` (Russian colour lockup for light backgrounds),
  `logo-be.svg` and `logo-en.svg` (Belarusian and English wordmarks),
  `logo-dark.svg` (colour lockup for dark backgrounds), `logo-light.svg`
  (one-colour ink version for print) and `logo-mark.svg` (the sun-and-crescent
  eye only).
- Live implementation: `src/components/ui/Logo.tsx`. `variant="full"` is the
  hero's main brand statement (sun, «САЛОН», ДЕНЬ, НОЧЬ, crescent);
  `variant="compact"` is the header/404 lockup (eye + one-line ДЕНЬ НОЧЬ);
  `variant="mark"` is the eye alone. The footer does not repeat the illuminated
  lockup: it closes the page with a typographic Playfair wordmark.
- **Theme-responsive:** the colours are logo tokens — `--logo-sun`,
  `--logo-moon`, `--logo-moon-filter`, `--logo-night-shadow`. In the day theme
  the sun is bright and НОЧЬ prints in deep royal blue (`#2637c9`); in the night
  theme the sun dims to antique gold, while НОЧЬ and the crescent glow in the
  blue-violet accent. Colour and filter transition over ~480 ms on theme change
  (motion is reduced to zero under `prefers-reduced-motion`); the lockup never
  moves or animates by itself.
- Sizing: header sets `--logo-emblem` (1.7–2.25 rem) and `--logo-word-size`
  (0.875–1.125 rem); the footer sets `--logo-lockup-width` (`clamp(15rem, 32vw,
  27rem)`) and `--logo-word-size` (`clamp(2.4rem, 7vw, 5rem)`). Keep the lockup
  width and let the arcs scale with it.
- Clear space: at least the height of the sun's rays on all sides. Never stretch,
  rotate, recolour the arcs outside the logo tokens, or replace the wordmark with
  a translated one.
- **The wordmark is localized.** The lockup reads the brand of the active locale:
  ДЕНЬ / НОЧЬ with the eyebrow «Салон» in Russian, ДЗЕНЬ / НОЧ with «Салон» in
  Belarusian and DAY / NIGHT with "SALON" in English. The letters are always set
  upper-case in Manrope, the day word in ink and the night word in the night
  colour; only the words and the eyebrow change, never the sun, crescent or
  geometry. The localized strings come from `common.brand` and
  `common.logoEyebrow`; the fallbacks in the component are the Russian lockup,
  used only by standalone documents such as the trilingual 404.
- Rendered reference (captured from production in all three locales and both
  themes): `docs/qa/screenshots/brand-lockup/header-{ru,be,en}-light.png`,
  `hero-{ru,be,en}-light.png`, `hero-ru-dark.png`, `hero-en-dark.png`,
  `footer-wordmark-ru.png` and `footer-wordmark-en.png`.
- Brand artwork family: the eye icon (`src/app/icon.svg`) is the compact
  sun-and-crescent eye on the brand night tile; `/favicon.ico` (16/32/48),
  `/apple-icon.png` (180) and the manifest icons (`/icons/icon-192.png`,
  `/icons/icon-512.png`) are generated from it. The localized social cards
  `public/og/og-{ru,be,en}.jpg` (1200 × 630) are typographic day/night
  miniatures of the site — lockup, tagline, contacts and blinds hairlines, no
  photography — generated by `scripts/generate-og.py`.

### 8.3 Buttons and links

- One primary action per viewport; everything else is `.btn` outlined or
  `.btn--ghost`/text.
- Buttons are pills because the site is otherwise square; this contrast is
  intentional.
- Touch targets ≥ 44 px; icon-only controls need an `aria-label`.
- Links in running text use `.link-underline--static` so they are discoverable
  without hover.

### 8.4 Header and footer

- Header: sticky, translucent `--header-bg` with a hairline bottom; compact
  lockup left, navigation centred, actions right (locale, theme switch, phone).
  Compact under 64 rem: lockup, theme switch, menu trigger. The full illuminated
  lockup belongs to the hero; the footer uses the typographic wordmark.
- The **theme switch lives only in the header** — never duplicate it in page
  content.
- Footer: oversized Playfair wordmark, salon description, phone CTA, navigation
  and contacts, then the legal line (УНП 590112702) and the copyright line in small
  print. Below them, a second hairline carries the project small print: created
  as part of «Digital Belarus» (localised as «Цифровая Беларусь» /
  «Цыфровая Беларусь» / "Digital Belarus"), the author and the source code
  repository —
  small, quiet typography with underlined links that pick up the accent on
  hover. Agent/model attribution is repository metadata, never site content.

### 8.5 Section patterns

These are the patterns implemented by the page sections; reuse them instead of
inventing new layouts.

- **Numbered section header** — kicker `01 — САЛОН` on the left (accent slat
  rule) and a counter on the right (`01 — 04`, `23 РАБОТЫ`), then the display/serif
  title and a lead paragraph in the second column; closed by a hairline. Used by
  every inner page hero and by the home sections.
- **Two-tone manifesto** — a short Playfair statement with the second line in
  italic `--ink-muted`, followed by two narrow body columns and a label/value row
  (home manifesto). One per page.
- **Editorial photo pair** — two photos with different ratios and a vertical
  offset (home collections, home gallery preview, related works). Photos are
  `.image-frame` children so hover zoom and 1 px framing stay consistent.
- **Collection row** — `КОЛЛЕКЦИЯ 01` label, serif collection name, italic
  Playfair tagline, body copy and an uppercase `ПОДРОБНЕЕ →` link beside a tall
  portrait photo; rows are separated by wide whitespace (collections index).
- **Numbered process/service list** — rows with a muted two-digit index, serif
  title, small body and a hairline between rows (home process, about services);
  the same row anatomy carries contact facts (contacts details).
- **Typographic panel** — a photo-less card with a giant index number, a
  `КОЛЛЕКЦИЯ` label and a product list at the bottom (home 04 card, collection
  detail intro). Keeps a grid of otherwise photographic cards from feeling flat.
- **Full-bleed diptych with overlaid labels** — two `.photo-mono` panels edge to
  edge, labels and serif words in `--media-ink` over `--media-scrim`
  (home concept: ДЕНЬ / НОЧЬ).
- **Marquee strip** — uppercase tracked product names separated by accent
  hairlines, duplicate track `aria-hidden` (home, under the hero).
- **Filter chips row** — `ПОКАЗАТЬ` label, pill buttons with `aria-pressed` and a
  `ПОКАЗАНО N ИЗ N` counter (gallery); active chip is the ink-filled pill.
- **Surface-alt band** — feature/visit sections switch to `--surface-alt`
  (home showroom, about showroom, contacts visit) to separate them from the paper
  sections; never stack two surface-alt sections without a paper one between.

## 9. Motion

Tokens: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`,
`--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`,
`--ease-blinds: cubic-bezier(0.76, 0, 0.24, 1)`; durations `--dur-fast: 140ms`,
`--dur-base: 240ms`, `--dur-slow: 480ms`, `--dur-wipe: 720ms`,
`--dur-reveal: 900ms`.

- Reveals: opacity + 24 px translate, `--dur-reveal`, once per element, staggered
  by 60–100 ms where appropriate.
- Hover: 1 px rules drawing in, 1.03 image zoom, colour changes — never layout
  shifts.
- Theme switch: full-screen blind wipe (7 horizontal slats, 380 ms close +
  stagger, theme swap behind the cover, 340 ms retract). Under
  `prefers-reduced-motion` the theme swaps instantly with no overlay.
- All motion must be implementable in CSS + a few JS timers; no animation
  libraries (policy in AGENTS.md).
- Nothing loops, autoplays or parallaxes.

## 10. Accessibility minimums (WCAG 2.2 AA)

- Contrast: body text and labels ≥ 4.5:1. `--ink` (≈19:1 day / ≈16:1 night),
  `--ink-muted` (6.5:1 / 8.3:1) and `--ink-faint` (5.1:1 / 5.7:1 — measured on
  `--surface-alt`, the darkest day surface and the lightest night surface) all
  pass AA; `--accent` fills always pair with `--accent-contrast`.
- Touch targets: interactive controls ≥ 44×44 px on touch layouts via
  `--tap-target` (header wordmark, theme switch, menu trigger, locale links,
  footer phone/social/nav links, phone links in the header and mobile menu).
  Inline text links are exempt (WCAG 2.2 §2.5.8).
- Visible `:focus-visible` ring using `--focus-ring` 2 px + 3 px offset on every
  interactive element, on both themes and on accent fills.
- Exactly one `h1` per page, ordered headings, semantic landmarks
  (`header`/`nav`/`main`/`footer`).
- Keyboard: menu, language switch, theme switch, gallery filters/lightbox fully
  operable; Escape closes overlays; focus returns to the trigger.
- Images: meaningful `alt` (localised) or `aria-hidden` for decoration.
- Skip link always first in the DOM.
- Honour `prefers-reduced-motion` in every animation primitive.

## 11. Do / Don't

**Do**

- Let a section be mostly empty.
- Put one oversized serif statement next to one tiny tracked label.
- Use a hairline where another site would use a card.
- Use the accent for a single rule or dot per view.
- Keep the catalogue photos warm and in colour.
- Put text on photography with `--media-ink` / `--media-ink-muted` and a
  `--media-scrim`, never a local `#fff`.

**Don't**

- Don't use white text on yellow or on the violet accent.
- Don't desaturate product photography.
- Don't add a second theme switch in page content.
- Don't hard-code colours, sizes, spacing, radii or durations — tokens only.
- Don't animate more than one thing at a time; the page should feel like light
  moving through a room, not a slideshow.
- Don't copy the reference's custom cursor, scroll hijacking or 10 px body copy.

# Typography — «День Ночь»

Two typefaces, one voice: an editorial serif for the salon's _promise_, a
technical sans for its _facts_.

## 1. Font pairing

| Role                | Family               | Weights used                    | Why                                                                                                                                                                                                                                  |
| ------------------- | -------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Display / editorial | **Playfair Display** | 400, 500, 600 + italic 400, 500 | High-contrast transitional serif with a true italic: reads as textile, craft and hospitality. Its Cyrillic capitals (Д, З, Ж, Ч, Ь) are generous and elegant at 100–200 px, which is exactly where our hero and section titles live. |
| UI / body           | **Manrope**          | 300, 400, 500, 600              | Geometric-humanist sans with excellent Cyrillic, tall x-height and open apertures at 14–19 px. Works as catalogue voice, navigation, labels, numbers and phone numbers (tabular figures).                                            |

Both families are **open source under the SIL Open Font License (OFL)** and are
loaded through `next/font/google` in `src/app/[locale]/layout.tsx` with
`subsets: ['latin', 'cyrillic']` and `display: 'swap'`. The build downloads and
self-hosts the fonts, so the site makes **no runtime font requests** (performance
policy in AGENTS.md). CSS families are exposed as:

- `--font-display: var(--font-playfair), 'Playfair Display', Georgia, 'Times New Roman', serif`
- `--font-body: var(--font-manrope), Manrope, system-ui, -apple-system, 'Segoe UI', sans-serif`

Logotypes and brand assets are outlined paths in `docs/design/logo*.svg`
generated from the same families, so the brand stays consistent offline/print.

### Weight rules

- Playfair Display: **500** for display and section titles (400 is too light at
  poster scale, 600+ gets brittle on Cyrillic); **600** for card titles; **italic 400/500** for the second half of a two-tone statement
  and for accent words. Never bold-italic at display sizes.
- Manrope: **300** for giant section indices only; **400** body; **500** labels,
  navigation and meta; **600** buttons, kickers and emphasised small print.
- Manrope has **no italic**. Never apply `font-style: italic` to Manrope — the
  browser would synthesise a slant. Italic emphasis always comes from Playfair
  Display or from colour/weight changes.

## 2. Type scale (fluid, `clamp()`)

Tokens live in `src/styles/tokens.css`; sizes below are the computed values at
360 px, 768 px, 1440 px and 1600 px viewport widths.

| Token             | clamp()                             | 360 px | 768 px | 1440 px | 1600 px | Role                            |
| ----------------- | ----------------------------------- | ------ | ------ | ------- | ------- | ------------------------------- |
| `--fs-display-xl` | `clamp(4rem, 13vw, 14rem)`          | 64     | 100    | 187     | 208     | Hero statement, 1–2 short lines |
| `--fs-display`    | `clamp(2.75rem, 8vw, 8.5rem)`       | 44     | 61     | 115     | 128     | Page hero heading               |
| `--fs-statement`  | `clamp(2rem, 4.6vw, 4.5rem)`        | 32     | 35     | 66      | 72      | Editorial statement / quote     |
| `--fs-h2`         | `clamp(1.75rem, 3.4vw, 3.25rem)`    | 28     | 28     | 49      | 52      | Section titles                  |
| `--fs-h3`         | `clamp(1.375rem, 2.2vw, 2rem)`      | 22     | 22     | 32      | 32      | Sub-headings, card titles       |
| `--fs-h4`         | `clamp(1.125rem, 1.5vw, 1.375rem)`  | 18     | 18     | 22      | 22      | Small headings                  |
| `--fs-lead`       | `clamp(1.125rem, 1.5vw, 1.375rem)`  | 18     | 18     | 22      | 22      | Lead paragraph                  |
| `--fs-body`       | `clamp(1rem, 1.15vw, 1.1875rem)`    | 16     | 16     | 16.6    | 18.4    | Running text (cap 19)           |
| `--fs-small`      | `0.875rem`                          | 14     | 14     | 14      | 14      | Small print, captions           |
| `--fs-label`      | `clamp(0.6875rem, 0.72vw, 0.75rem)` | 11     | 11     | 11      | 11.5    | Labels, kickers, nav (cap 12)   |
| `--fs-index`      | `clamp(2.5rem, 6.5vw, 6rem)`        | 40     | 50     | 94      | 96      | Giant section index numbers     |

Line heights and tracking:

| Token                | Value      | Applied to               |
| -------------------- | ---------- | ------------------------ |
| `--lh-display`       | `0.95`     | display-xl, display      |
| `--lh-heading`       | `1.08`     | h2, h3, section titles   |
| `--lh-body`          | `1.6`      | body copy                |
| `--lh-label`         | `1.2`      | kickers, labels, meta    |
| `--tracking-display` | `-0.025em` | display-xl, display      |
| `--tracking-heading` | `-0.01em`  | h2/h3/statement          |
| `--tracking-body`    | `0`        | body                     |
| `--tracking-label`   | `0.18em`   | kickers, nav, labels     |
| `--tracking-wide`    | `0.32em`   | micro-labels over photos |
| `--measure`          | `62ch`     | paragraph max width      |

## 3. Usage rules

### 3.1 Hierarchy

1. **Hero statement** (`.display-xl` or `.display`): one per page. Two lines,
   short. Optionally split across two tones: line 1 `--ink`, line 2 italic and
   `--ink-muted` (`display-xl + em`), or the "day / night" pair — one word
   upright, one italic.
2. **Section title** (`.section-title` / `h2`): Playfair, one to three words,
   preceded by a `.section-index` number or a `.kicker` eyebrow.
3. **Statement / quote** (`.statement`): a serif sentence at 32–72 px, used once
   for a brand manifesto ("Мы не просто продаём шторы…").
4. **Sub-headings** (`h3`, `--fs-h3`): collection names, card titles.
5. **Body** (`p`, `--fs-body`): Manrope 400, `--lh-body`, max 62 ch.
6. **Labels** (`.kicker`, `.label`): Manrope 500/600 uppercase, 11–12 px, tracked.
   Never longer than 4–5 words; never used for sentences.
7. **Section index** (`.section-index`): Manrope 300, tabular, `--ink-faint`,
   positioned above the title, left-aligned with it. It is decoration with
   meaning — hide it from screen readers if the section is already titled (use
   `aria-hidden="true"`).

### 3.2 Which face where

- **Playfair Display:** hero, page headings, section titles, statements, card
  titles, pull quotes, big phone number in the footer.
- **Manrope:** body, leads (optional Playfair? no — body face), labels, kickers,
  indices, navigation, locale switch, buttons, form-like rows, meta, legal lines,
  phone number in the header.
- Never set more than 62 ch of running text in Playfair.
- Never use Playfair below 20 px except the footer phone; the only sanctioned
  small-serif role is the italic collection tagline at `--fs-h3`/`--fs-h4`.
- Never letterspace Playfair lowercase; the italic collection tagline is the
  only place where italic Playfair is set small.

### 3.3 Two-tone and italic accents

The signature headline treatment, inherited from the reference and sharpened
for the brand:

```
ДЕНЬ                    ← Playfair 500, --ink, upright
  Ночь                  ← Playfair italic 500, --ink-muted, indented
```

- Use it once per page, in the hero or the main statement.
- The second line is indented by 12–18 % of the container width (or aligned to
  the 2nd/3rd grid column).
- Italic words inside a sentence are allowed for brand tone ("тёплый _бамбук_"),
  maximum one per paragraph.
- The wordmark is not set in Playfair: the brand lockup follows the shop sign
  (Manrope 500, uppercase, day word in ink and night word in the night colour,
  with the sun and crescent arcs — see visual-language.md §8.2). Never italicise
  it. The words are localized: ДЕНЬ / НОЧЬ, ДЗЕНЬ / НОЧ, DAY / NIGHT, with the
  eyebrow «Салон» / «Салон» / "Salon".

### 3.4 Labels, numbers, legal text

- Small caps UI labels are set in **uppercase** with `--tracking-label`
  (`0.18em`); micro-labels over photography use `--tracking-wide` (`0.32em`) and
  `--label--wide`.
- Phone numbers, indices, prices and table values use
  `font-variant-numeric: tabular-nums` (already applied in header/footer/index).
- Legal small print: `--fs-label`, uppercase, `--ink-faint`; the English credit
  line stays sentence case, `--fs-small`, low emphasis. It is a project credit,
  not brand copy.
- Do not use ALL CAPS for headings in Playfair; caps are reserved for the
  wordmark and labels. Russian all-caps words are long and spiky.

## 4. Cyrillic and Belarusian support

Trilingual RU / BE / EN is a hard requirement, and Belarusian is a first-class
locale. Both families cover the full Belarusian alphabet:

- `ў` (U+045E), `і` (U+0456), `ё` (U+0451) are inside the Google Fonts
  **cyrillic** subset unicode range (U+0400–045F) for both Playfair Display and
  Manrope.
- The Belarusian apostrophe (`’`, U+2019) is delivered by the **latin** subset's
  punctuation range; `next/font` loads both subsets together, so it renders in
  the same family.
- Playfair Display's cyrillic subset includes the uppercase forms used in the
  wordmark: `Д З Е Н Ь О Ч` — verified during logo generation (no missing
  glyphs), so `text-transform: uppercase` on `День`/`Дзень` is safe.
- Never fake a Belarusian character with Latin lookalikes (`i` → `і`, `u` → `ў`),
  never transliterate, never leave an RU string untranslated in BE pages.
- Test strings before shipping any typographic change:

  ```
  Дзень і ноч · Ваўкавыск · карнізаў · жалюзі «Ісотра» ·
  Дзень Ноч — салён штор, карнізаў і жалюзі · ’
  ```

  Check line breaks, descenders and the apostrophe in Playfair italic as well as
  Manrope.

- Russian/Belarusian words are ~15–25 % longer than English. Keep buttons and
  nav items `white-space: nowrap`, allow wrapping in headings, and test
  `--fs-display-xl` at 1440 px with the longest locale strings.
- `lang` attributes: the document gets `lang` from next-intl; the locale switcher
  sets `lang`/`hreflang` on each link so screen readers can pronounce language
  names correctly.

## 5. Do / Don't

**Do**

- Pair a 12 px tracked label with a 100 px serif statement; the contrast is the
  design.
- Keep display lines short (2–5 words) and let them breathe with `--lh-display`.
- Use italic only from Playfair, and only for the brand's "night" voice.
- Use tabular figures for anything that lines up (phones, sizes, prices, indices).
- Set body copy at 16–19 px with comfortable 1.6 leading.

**Don't**

- Don't set paragraphs in Playfair, and don't set headings in uppercase.
- Don't use more than two weights in one view.
- Don't letterspace lowercase serif or italic text.
- Don't apply synthetic italic to Manrope.
- Don't hard-code font sizes or line heights — use the tokens above.

# Accessibility checklist — «День Ночь» website

- Status: active
- Date: 2026-12-02
- Owner: QA
- Target: WCAG 2.2 AA for every page, every locale (`ru`, `be`, `en`) and both
  themes (day/light, night/dark). Behaviour spec:
  [../specs/accessibility.md](../specs/accessibility.md).

How to use: run the automated block first, then work through the manual
sections on the production build (`NEXT_DIST_DIR=.next-qa pnpm start -p 3205`,
`BASE=http://127.0.0.1:3205`). Record results (pass/fail + defect id) as you go;
the launch report only needs the failing rows and the summary.

## 0. Automated / scripted checks

These catch the cheap regressions without a browser. They are not a substitute
for the keyboard pass.

```bash
BASE=http://127.0.0.1:3205
for l in ru be en; do
  for p in "" /collections /collections/bamboo-wood /collections/roller-blinds \
           /collections/plisse /collections/curtain-rods /gallery /about /contacts; do
    html=$(curl -s "$BASE/$l$p")
    echo "== /$l$p"
    echo "lang:      $(echo "$html" | grep -o '<html lang="[^"]*"' | head -1)"
    echo "h1 count:  $(echo "$html" | grep -o '<h1' | wc -l)"
    echo "main:      $(echo "$html" | grep -o '<main' | wc -l)"
    echo "header:    $(echo "$html" | grep -o '<header' | wc -l)"
    echo "footer:    $(echo "$html" | grep -o '<footer' | wc -l)"
    echo "nav:       $(echo "$html" | grep -o '<nav' | wc -l)"
    echo "skip-link: $(echo "$html" | grep -o 'href="#main"' | wc -l)"
    echo "img w/o alt: $(echo "$html" | grep -o '<img[^>]*>' | grep -vc 'alt=')"
    echo "new-tab rel: $(echo "$html" | grep -o 'target="_blank"' | wc -l) / $(echo "$html" | grep -o 'rel="noopener noreferrer"' | wc -l)"
  done
done
# localized 404
curl -s -o /dev/null -w '404 status: %{http_code}\n' "$BASE/ru/no-such-page"
curl -s "$BASE/ru/no-such-page" | grep -o '<html lang="[^"]*"'
```

Expected: `lang` matches the URL locale; exactly one `<h1>`; exactly one
`<main>`, `<header>`, `<footer>`; at least one `<nav>`; one skip link; zero
`<img>` without `alt`; `target="_blank"` count == `rel="noopener noreferrer"`
count; unknown path returns `404` with the localized shell.

Also check the raw theme default (no-JS): `<html data-theme>` is set by the
inline script before paint; with JavaScript disabled the light theme renders and
all content is visible (no `.reveal` hidden state).

## 1. Document-level (all pages, both themes)

| # | Check | Where | Result |
| --- | --- | --- | --- |
| 1.1 | One `<header>`, one `<main id="main">`, one `<footer>`, sections named by headings | HTML | |
| 1.2 | Exactly one `<h1>`; heading levels not skipped (h1 → h2 → h3) | HTML | |
| 1.3 | `<html lang="ru\|be\|en">` matches the route | HTML | |
| 1.4 | Skip link "Перейти к содержанию" is the first focusable element, visible on focus, jumps to `#main` | keyboard | |
| 1.5 | Page title and meta description localized and unique | HTML | |
| 1.6 | Current section marked up in navigation (aria-current / visual state) | header | |
| 1.7 | No keyboard trap outside the intentional lightbox/menu traps | keyboard | |
| 1.8 | Focus order follows the visual order; no `tabindex > 0` | keyboard | |
| 1.9 | No positive `tabindex`, no `onClick` on non-interactive elements | source | |
| 1.10 | Colour is never the only carrier of information (current nav, filters, theme state) | visual | |

## 2. Header, footer, language switcher

| # | Check | Result |
| --- | --- | --- |
| 2.1 | Wordmark links to `/{locale}`; visible focus ring in both themes | |
| 2.2 | Main nav is `nav` with an accessible name from `nav.ariaLabel`; links are locale-aware | |
| 2.3 | Phone CTA is a `tel:` link with an accessible name (not just an icon); the number is announced | |
| 2.4 | Language switcher: three links with native language names, target the same page in the target locale, `lang` of non-active items correct | |
| 2.5 | Theme switcher: `role="switch"`, `aria-checked` matches the theme, label from `theme.*`, Enter/Space toggles, state survives reload | |
| 2.6 | The header stays usable while scrolling; no content hidden underneath; anchor targets clear the sticky header | |
| 2.7 | External links (Instagram, map) open in a new tab, `rel="noopener noreferrer"`, accessible "opens in a new tab" hint | |
| 2.8 | Footer: nav/collection/contact link groups labelled; UNP legal line present; no duplicate theme switcher | |
| 2.9 | Mobile (390 px): menu button has accessible name + `aria-expanded`/`aria-controls`; focus moves into the menu; Escape closes; focus returns to the trigger; background scroll locked | |

## 3. Gallery filter and lightbox (interactive islands)

| # | Check | Result |
| --- | --- | --- |
| 3.1 | Filter chips are `button`s with `aria-pressed`; "All" + one chip per category; active chip never hidden | |
| 3.2 | Filtering updates the grid live without a page reload, keeps focus on the chip | |
| 3.3 | Every grid item is reachable by Tab and activatable by Enter/Space | |
| 3.4 | Lightbox is `role="dialog"` + `aria-modal="true"`, labelled (title/caption or `aria-label`), rendered above the page | |
| 3.5 | Lightbox shows the photo, localized caption, category, counter "N / total", and the Instagram source link when a code exists | |
| 3.6 | Escape closes; ArrowLeft/ArrowRight navigate; focus is trapped inside while open; closing returns focus to the photo button that opened it | |
| 3.7 | Background scroll is locked while open and restored on close; closing at the last/first photo does not overshoot | |
| 3.8 | Lightbox works with `prefers-reduced-motion: reduce` (no zoom/cross-fade) | |
| 3.9 | Filter + lightbox work in all three locales (labels, counter, caption, alt) | |

## 4. Images and media

| # | Check | Result |
| --- | --- | --- |
| 4.1 | Every meaningful image has a localized, descriptive `alt` from the content modules | |
| 4.2 | Decorative images/SVG are `alt=""` / `aria-hidden="true"` | |
| 4.3 | Alt never claims something the photo does not show (compare with `docs/content/image-credits.md`) | |
| 4.4 | Background-image text overlays keep ≥ 4.5:1 contrast (or text has a solid/overlay scrim) | |
| 4.5 | No image conveys information available only visually | |

## 5. Contrast (WCAG 2.2 AA)

Contrast ratios computed from `src/styles/tokens.css`; check that components use
these pairs and no hardcoded colours.

| Theme | Pair | Ratio | Verdict |
| --- | --- | --- | --- |
| light | `--ink` on `--bg` (#0b0b0a / #faf9f5) | 18.69 | pass (AAA) |
| light | `--ink-muted` on `--bg` (#5d5a52 / #faf9f5) | 6.54 | pass (AA) |
| light | `--ink-faint` on `--bg` (#8a857a / #faf9f5) | 3.49 | **only for non-essential / large text — check every use** |
| light | `--accent-strong` on `--bg` (#8a6d00 / #faf9f5) | 4.67 | pass (AA) |
| light | `--accent-contrast` on `--accent` (#0b0b0a / #f2c200) | 11.71 | pass; never white on yellow |
| dark | `--ink` on `--bg` (#f4f2ff / #07070c) | 18.18 | pass (AAA) |
| dark | `--ink-muted` on `--bg` (#a8a2c6 / #07070c) | 8.28 | pass (AAA) |
| dark | `--ink-faint` on `--bg` (#7b7594 / #07070c) | 4.61 | pass (AA, just) |
| dark | `--accent-strong` on `--bg` (#b3a6ff / #07070c) | 9.39 | pass (AAA) |
| dark | `--accent-contrast` on `--accent` (#0b0b0a / #7b6bff) | 5.05 | pass (AA) |
| dark | white on `--accent` (#ffffff / #7b6bff) | 3.90 | fail — never white text on the violet accent |

| # | Check | Result |
| --- | --- | --- |
| 5.1 | Body/UI text ≥ 4.5:1 in both themes (browser devtools colour picker or a contrast checker on the real page) | |
| 5.2 | Large display text (≥ 24 px / ≥ 18.66 px bold) ≥ 3:1 | |
| 5.3 | Focus indicator ≥ 3:1 against both the component and the background, visible on every interactive element in both themes | |
| 5.4 | Link/underline colours readable; no yellow small text on white | |
| 5.5 | Non-text UI (toggle state, form-like chips, borders that carry meaning) ≥ 3:1 | |

## 6. Keyboard-only traversal script

Run once per page template per theme; no mouse.

1. Load the page. Press **Tab** once → skip link appears; **Enter** → focus lands
   in `<main>`.
2. Tab through the header: wordmark → nav links (focus visible on each) → phone →
   language switcher → theme switch. Toggle the theme with **Enter** and
   **Space**; reload — the choice persists; `OS dark` + fresh profile → dark.
3. Mobile 390 px: open the menu with **Enter**; Tab through overlay links and
   language links; **Escape** → menu closed, focus back on the trigger.
4. Gallery: Tab to filters → activate each chip with Enter/Space → the grid
   updates and focus stays sensible. Tab into the grid, open a photo with Enter,
   navigate with arrows, **Escape** → focus returns to the photo button.
5. Footer: all link groups reachable, external links announce a new tab, phone
   link reachable.
6. There is no point where focus is invisible, stuck, or lost to `<body>`.

## 7. Screen-reader smoke test (one pass, Chromium + NVDA/VoiceOver at hand)

- [ ] Landmarks list reads header/nav/main/footer; the page has one main.
- [ ] Heading navigation (H) shows the intended outline and one h1.
- [ ] Theme switch announces role, state and label; toggling announces state.
- [ ] Lightbox announces dialog, its name, then the photo/caption/counter; arrows
      navigate and the counter updates.
- [ ] Gallery chips announce pressed state.
- [ ] Language switcher items announce the target language.
- [ ] Phone link reads as a phone number; Instagram/map links announce new tab.

## 8. Motion, zoom, reflow, preferences

| # | Check | Result |
| --- | --- | --- |
| 8.1 | `prefers-reduced-motion: reduce`: no marquee, no reveal movement, no slat wipe, no lightbox zoom — content still appears (nothing stays `opacity: 0`) | |
| 8.2 | 200 % browser zoom on the home page and gallery: no clipped/overlapping text | |
| 8.3 | 400 % zoom / 320 px width: no horizontal scroll (reflow), content single-column | |
| 8.4 | Forced colours / high contrast: content still readable, focus visible | |
| 8.5 | No autoplaying motion that cannot be paused (only the decorative marquee; stops under reduced motion) | |
| 8.6 | Both themes load the same assets; switching does not reload images or reset scroll | |

## 9. Sign-off

| Item | Owner | Result |
| --- | --- | --- |
| Automated checks (§0) | QA | |
| Keyboard traversal (§6) | QA | |
| Screen reader smoke (§7) | QA | |
| Contrast review (§5) | QA | |
| Defects filed in launch report | QA | |

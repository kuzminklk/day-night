# QA plan — «День Ночь» website

- Status: active
- Date: 2026-12-02
- Owner: QA
- Companion documents: [2026-12-02-launch.md](2026-12-02-launch.md) (execution report),
  [accessibility-checklist.md](accessibility-checklist.md), `docs/specs/**`.

## 1. Scope

In scope: the statically rendered marketing website of the «День Ночь» salon —
Home, Collections index, four collection pages, Gallery, About, Contacts, the
localized 404, the site shell (header/footer), the day/night themes, the
language switch, the gallery filter and lightbox, metadata/JSON-LD/sitemap.

Out of scope: backend, forms, payments, analytics, admin, Instagram itself,
production Vercel deployment (covered by `docs/ops`), content fact-checking
beyond the provenance rules in `docs/content/sources.md`.

The site has no runtime data and no server state, so most behaviour is verified
on the production build served locally, plus static inspection of the HTML.

## 2. Quality gates (automated)

Run from the project root. QA uses a private dist directory (`.next-qa`) and
port `3205` so parallel agents and the Lead (`:3000`) never collide.

| # | Gate | Command | Must pass |
| --- | --- | --- | --- |
| G1 | TypeScript strict | `NEXT_DIST_DIR=.next-qa pnpm typecheck` | 0 errors |
| G2 | ESLint | `NEXT_DIST_DIR=.next-qa pnpm lint` | 0 errors, 0 warnings |
| G3 | i18n parity script | `node scripts/check-i18n.mjs` | 0 problems |
| G4 | Unit/content tests | `NEXT_DIST_DIR=.next-qa pnpm test` | all tests green |
| G5 | Production build + prerender | `NEXT_DIST_DIR=.next-qa pnpm build` | build succeeds, every route `○ (Static)` |
| G6 | Route smoke (curl) | see §4 | all routes 200 / localized content |
| G7 | Visual review | see §5 | no blocker/major visual defects |
| G8 | Accessibility review | `accessibility-checklist.md` | no serious violations |

G4 is our own suite in `tests/`:

- `tests/content.test.ts` — content model contracts: four collections with
  unique slugs and indexes 01–04, tri-lingual `Localized`/`LocalizedList` values,
  image registry provenance and real dimensions (sharp), gallery/instagram
  contracts, verified salon facts, no prices/hotlinks/invented facts, image
  credits present for every committed photo.
- `tests/messages.test.ts` — namespace set and one-namespace-per-file rule,
  leaf-key parity across ru/be/en (mirror of G3), no empty values, no
  placeholders, no prices/phone duplication, page-owned namespaces translated.

## 3. Coverage matrix

Locales: `ru` (default), `be`, `en`. Themes: light (day), dark (night).
Viewports: mobile 390 × 844, tablet 768 × 1024, desktop 1600 × 1000, plus
overflow spot checks at 320, 1024, 1440 and 1920 px.

| Route | ru | be | en | light | dark | mobile | tablet | desktop |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` → `/ru` redirect | — | — | — | — | — | — | — | ✔ |
| `/{l}` home | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | spot | ✔ |
| `/{l}/collections` | ✔ | ✔ | ✔ | ✔ | ✔ | spot | spot | ✔ |
| `/{l}/collections/bamboo-wood` | ✔ | ✔ | ✔ | ✔ | ✔ | spot | spot | ✔ |
| `/{l}/collections/roller-blinds` | ✔ | ✔ | ✔ | spot | spot | — | — | spot |
| `/{l}/collections/plisse` | ✔ | ✔ | ✔ | spot | spot | — | — | spot |
| `/{l}/collections/curtain-rods` | ✔ | ✔ | ✔ | spot | spot | — | — | spot |
| `/{l}/gallery` | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | spot | ✔ |
| `/{l}/about` | ✔ | ✔ | ✔ | ✔ | ✔ | spot | — | ✔ |
| `/{l}/contacts` | ✔ | ✔ | ✔ | ✔ | ✔ | spot | — | ✔ |
| unknown path in locale (404) | ✔ | ✔ | ✔ | spot | — | — | — | spot |

HTML-level checks per route (curl, no JS): `<html lang>` matches the locale,
localized `<title>`/`<meta name="description">`, `hreflang` alternates for
ru/be/en/x-default, canonical pointing at the production domain, exactly one
`<h1>`, localized `<nav>`/footer content, the brand wordmark, no unlocalized
English/Russian leak in `be`.

## 4. Route smoke procedure

```bash
NEXT_DIST_DIR=.next-qa pnpm build
NEXT_DIST_DIR=.next-qa pnpm start -p 3205 &
BASE=http://127.0.0.1:3205

# redirect
curl -sI $BASE/ | grep -iE '^(HTTP|location)'
# pages (status + a locale-specific marker)
for l in ru be en; do
  for p in "" /collections /collections/bamboo-wood /collections/roller-blinds \
           /collections/plisse /collections/curtain-rods /gallery /about /contacts; do
    code=$(curl -s -o /dev/null -w '%{http_code}' $BASE/$l$p); echo "$l$p $code"
  done
done
# localized 404
curl -s -o /dev/null -w '%{http_code}\n' $BASE/ru/no-such-page   # expect 404
curl -s $BASE/ru/no-such-page | grep -o '<html lang="[^"]*"'
```

Expected: `/` → `308` to `/ru`; every listed page `200`; an unknown path inside
a locale `404` with the localized shell/404 copy; no route falls back to the
Next.js default 404 (which would be English-only).

## 5. Visual review procedure

Screenshots are captured from the production server with system Chrome via the
Playwright CLI (no test-runner dependency):

```bash
cd /tmp
npx playwright screenshot --channel=chrome --viewport-size=1600,1000 \
  --wait-for-timeout=2500 --full-page http://127.0.0.1:3205/ru /tmp/shot.png
# dark theme pass: add --color-scheme=dark; light pass: --color-scheme=light
# mobile: --viewport-size=390,844
```

The app applies the stored theme first, then `prefers-color-scheme`, so the
`--color-scheme` flag is a faithful default-theme check. Captures are stored in
`docs/qa/screenshots/` with a stable naming scheme
`<page>-<locale>-<theme>-<viewport>.png`. Every screenshot is reviewed for:
hierarchy and rhythm, header collisions, image/aspect-ratio problems, broken or
missing images, text overflow/clipping, overlapping display type, untranslated
or wrong-locale strings, contrast/focus visibility, theme-specific regressions
(e.g. dark-on-dark), and mobile tap-target/spacing issues.

## 6. Acceptance checklist (from docs/specs)

### Site structure (`site-structure.md`)

- [ ] Every route renders in all three locales and is statically prerendered.
- [ ] `/` redirects to `/ru`; `localePrefix: 'always'`; no locale cookie.
- [ ] All routes in §3 return 200; unknown paths return the localized 404.
- [ ] Navigation highlights the current section; all links are locale-aware.
- [ ] Header is sticky/usable while scrolling and never covers content.
- [ ] Footer reachable from every page; contains contacts and the UNP legal line.
- [ ] Page composition matches the spec for home, collections, collection,
      gallery, about and contacts.

### i18n (`i18n.md`)

- [ ] `node scripts/check-i18n.mjs` passes; no missing/extra leaf keys.
- [ ] No user-facing string hardcoded in a component.
- [ ] Switching locale keeps the current route and the current page.
- [ ] `<html lang>` matches the active locale; metadata/JSON-LD localized.
- [ ] `be` is natural Belarusian (not a Russian calque) and `en` is English.

### Collections (`collections.md`)

- [ ] Index shows the four collections in display order with alternating rows.
- [ ] `curtain-rods` renders a typographic hero/card without photography.
- [ ] "Also in the salon" strip lists roman, «Исотра», vertical blinds, home
      textiles and roller-blind repair.
- [ ] Collection pages: description, products, 4 features, facts table, related
      work strip (omitted when empty), CTA band.
- [ ] No prices; every fact traceable to `docs/content/sources.md`.

### Gallery (`gallery.md`)

- [ ] Filters: All + one chip per category, `aria-pressed`, instant, URL-less.
- [ ] Grid/lightbox editorial mosaic; mobile two columns.
- [ ] Lightbox: labelled modal, counter, Instagram source link when present,
      Escape close, arrow navigation, focus trap and focus return.
- [ ] Reduced motion: no zoom/cross-fade animation.
- [ ] All items have tri-lingual titles, captions and alt text.

### Theme switcher (`docs/specs/theme-switcher.md`, ADR 0002)

- [ ] Single blinds-style switcher in the header, `role="switch"`, keyboard
      operable, correct `aria-checked`/label.
- [ ] Stored choice in `localStorage` wins; otherwise `prefers-color-scheme`; no
      flash of the wrong theme on reload.
- [ ] `data-theme` + `color-scheme` flip together; images are not inverted.
- [ ] Reduced motion: theme changes without the slat wipe.
- [ ] Both themes meet contrast; no token hardcoding in components.

### Accessibility (`accessibility.md`)

- [ ] Landmarks, exactly one `h1` per page, ordered headings.
- [ ] Skip link first focusable, points at `#main`.
- [ ] Visible `:focus-visible` ring in both themes.
- [ ] Mobile menu, theme switch, filter chips and lightbox keyboard operable
      with focus management.
- [ ] Alt text on every meaningful image; decorative SVG `aria-hidden`.
- [ ] External links open in a new tab with `rel="noopener noreferrer"` and an
      accessible hint.
- [ ] Contrast ≥ 4.5:1 (large display text ≥ 3:1) in both themes.
- [ ] 200 % zoom / 320 px reflow without clipping or horizontal scroll.
- [ ] `prefers-reduced-motion` honoured by all motion.

### SEO (`seo.md`)

- [ ] Per-locale title/description on every page; unique.
- [ ] Canonical on the production domain; `hreflang` ru/be/en + `x-default`.
- [ ] One JSON-LD `HomeGoodsStore` per page matching visible facts.
- [ ] `sitemap.xml` covers every prerendered route; `robots.txt` points at it;
      manifest and icons resolve.

### Performance (`performance.md`)

- [ ] Every route statically prerendered; no runtime data fetch.
- [ ] `next/image` everywhere with registry dimensions and correct `sizes`;
      lazy below the fold, priority hero.
- [ ] Fonts self-hosted at build time; no runtime font/third-party requests.
- [ ] No layout shift from media/fonts; images cached immutably.
- [ ] Client JS limited to interactive islands; budget ~120 KB gzipped/page.

### Responsive layout (`responsive-layout.md`)

- [ ] No horizontal scrolling at 320, 768, 1024, 1440, 1920 px.
- [ ] Header remains usable; menu overlay works on mobile; tap targets ≥ 44 px.
- [ ] Display type never overlaps or clips at 200 % zoom.

## 7. Defect severity

| Severity | Definition | Examples |
| --- | --- | --- |
| Blocker | Prevents launch or a core journey | route 500/404, untranslated locale, broken build, unreadable text/contrast failure in a theme, missing core page content |
| Major | Visible quality/credibility defect a client would reject | broken/missing image, layout overlap, broken keyboard navigation, unreachable CTA, wrong metadata/OG image |
| Minor | Polish issue | spacing/rhythm inconsistency, subtle contrast miss, copy typo, hover-state nit |

Defects found in another owner's files are reported to the Lead with
`file:line`, reproduction (URL/viewport/theme) and severity — QA never edits
files outside `tests/**` and `docs/qa/**`.

## 8. Known risks

1. **Parallel development.** The tree is in flux while page owners write; gates
   are re-run until stable. A failure caused by an unfinished page is recorded
   as "pending", not as a defect.
2. **Content capture date.** Photography/copy were captured 2026-12-02 from the
   public Instagram profile; Instagram may change after that. Facts must stay
   traceable to `docs/content/sources.md`; open client questions are listed
   there.
3. **Build-time Google Fonts.** `next/font/google` downloads fonts at build
   time; an offline build fails at G5. Retry with network; do not vendor fonts
   without an ADR.
4. **Theme verification without a browser runner.** The Playwright CLI is used
   for screenshots only; interactive keyboard checks (lightbox trap, menu focus)
   are manual and recorded in the accessibility checklist.
5. **Contrast of the accent.** The sun-yellow accent is not usable as small text
   on white or with white text; the dark violet accent is not usable as a large
   surface behind black text. Token pairs are spot-checked, not exhaustively
   computed.
6. **Screenshot size.** Full-page PNGs must stay small (< 1.5 MB) for the repo;
   re-encode if needed.
7. **Local-only production server.** Route/refresh tests run against
   `127.0.0.1:3205`; deployment-specific behaviour (Vercel headers/CDN,
   redirect status) is out of scope here and covered by `docs/ops`.

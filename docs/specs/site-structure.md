# Site structure

## Routes

The site is a single locale-prefixed route tree. Every page exists in `ru`, `be`
and `en`; `ru` is the default locale and `/` redirects to `/ru`.

| Route | Page | Purpose |
| --- | --- | --- |
| `/{locale}` | Home | The showcase: day/night concept, collections overview, process, gallery preview, Instagram, showroom CTA |
| `/{locale}/collections` | Collections | Index of the four product collections plus the additional product strip |
| `/{locale}/collections/{slug}` | Collection | One page per collection: `bamboo-wood`, `roller-blinds`, `plisse`, `curtain-rods` |
| `/{locale}/gallery` | Gallery | Filterable portfolio with a lightbox |
| `/{locale}/about` | About | The salon and how it works |
| `/{locale}/contacts` | Contacts | Address, phone, map link, Instagram, UNP |

There is no index route at the top level: the middleware redirects to the default
locale. Unknown paths under a locale (and unknown collection slugs) are unmatched
routes rendered by `src/app/global-not-found.tsx` — a trilingual, styled 404
document with one home link per locale (ADR 0008).

## Page composition

- **Home.** Hero (the illuminated signage lockup as the main brand statement,
  full-bleed photography, two CTAs) →
  product marquee → manifesto with verified salon facts → four collection cards →
  day/night concept interlude → process (4 steps) → gallery preview → Instagram
  feed → showroom/contact band.
- **Collections.** Page hero → four alternating editorial rows → "also in the
  salon" product strip. Each collection page: hero (photo or typographic block for
  the curtain-rods collection) → description → products → features → verified
  facts → related work strip → call-to-action band.
- **Gallery.** Page hero → category filters → photo grid → lightbox. Each photo
  links to its source Instagram post when one exists.
- **About.** Salon story with verified facts only, product world, process,
  showroom photograph, CTA.
- **Contacts.** Showroom photograph, address with map link, phone, Instagram,
  UNP, visit note.

## Header and footer

- Sticky header: wordmark home link, main navigation, language switcher, blinds
  theme switcher, phone CTA. A mobile menu replaces the centre navigation below
  the tablet breakpoint. The header never duplicates the theme switcher in page
  content.
- Footer: oversized typographic wordmark, short salon description, navigation,
  collection links,
  contacts, legal line (UNP 590112702), a languages block, the small copyright
  print, and the project small print: the site is created as part of the
  «Digital Belarus» project (shown in the locale's own name — «Цифровая
  Беларусь» in Russian, «Цыфровая Беларусь» in Belarusian, "Digital Belarus" in
  English), credits the author and links the source code on GitHub. The three credit links open in a new tab and carry a screen-reader
  hint; they are localized. No agent/model attribution appears in the site
  content.

## Acceptance criteria

- Every route renders in all three locales and is statically prerendered.
- Navigation highlights the current section; all links are locale-aware.
- The header stays usable while scrolling and never covers the skippable content.
- The footer is reachable from every page and contains the contacts and legal line.
- No route returns an unlocalized 404 page.

# Content model

## Layers

1. **Message catalogues** (`messages/<locale>/<namespace>.json`) — interface copy:
   navigation, buttons, section titles, leads, labels, form-like microcopy.
2. **Content modules** (`src/content/`) — structured domain data with localized
   values: salon contacts, collections, gallery items, Instagram posts and the
   image registry.
3. **Images** (`public/images/`) — committed derivatives of the salon's own
   photography, registered with intrinsic dimensions in `src/content/images.ts`.

## Modules

- `salon.ts` — verified salon facts: brand, UNP, phone, localized city and
  address, Instagram link, map link.
- `collections.ts` — the four product collections with index, title, tagline,
  description, products, features, facts and optional picture.
- `gallery.ts` — curated works with category, localized title/caption/alt and the
  source Instagram shortcode.
- `instagram.ts` — six curated posts for the home feed with localized captions.
- `index.ts` — read-only getters used by pages (`getCollections`, `getCollection`,
  `getGallery`, `getGalleryByCategory`, `getInstagramPosts`) and the `pick` /
  `pickList` localization helpers.
- `types.ts` — `Localized`, `LocalizedList`, `ImageAsset`, `Picture`,
  `Collection`, `GalleryItem`, `InstagramPost`.

## Rules

- Facts must be traceable to `docs/content/sources.md`; never invent founding
  years, awards, prices, hours or reviews.
- Images are never hotlinked; derivatives are committed and credited.
- Alt text is content, not decoration: it describes what the photo shows, in all
  three locales.
- Prices are not published; the salon calculates them individually after the
  measurement.
- Changing the content model means updating the specs and any affected pages.

## Acceptance criteria

- Every page reads copy from messages and data from content modules.
- A grep for `День`, `Волковыск` or a phone number in components returns nothing.
- Every image used in a component exists in the registry with correct dimensions.

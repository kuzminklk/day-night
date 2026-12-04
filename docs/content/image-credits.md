# Image credits

All photographs on this website are the salon’s own photographs, published on its
public Instagram profile [@day_night_volkovysk](https://www.instagram.com/day_night_volkovysk/).
They were captured from the public profile on 2026-12-02, resized and re-encoded as
derivatives under `public/images/`. The originals stay on Instagram: every derivative
below links to the source post. The salon keeps all rights to the photography; the
MIT licence of this repository does **not** cover the images.

If the salon asks us to remove or replace a photograph, delete the derivative file, the
registry entry in `src/content/images.ts` and the row below, then rebuild.

| File | Source post |
| --- | --- |
| `/images/home/hero-day.jpg` | https://www.instagram.com/p/Db5UzdnCGMY/ |
| `/images/home/hero-night.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/home/concept-day.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/home/concept-night.jpg` | https://www.instagram.com/p/Dda98fwCCVL/ |
| `/images/home/process-detail.jpg` | https://www.instagram.com/p/Dda98fwCCVL/ |
| `/images/home/about-interior.jpg` | https://www.instagram.com/p/Db5UzdnCGMY/ |
| `/images/collections/blinds.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/collections/roller-blinds.jpg` | https://www.instagram.com/p/DMu4VgTI_bK/ |
| `/images/collections/plisse.jpg` | https://www.instagram.com/p/DdVo-1FiIpq/ |
| `/images/gallery/bamboo-kitchen.jpg` | https://www.instagram.com/p/Dda98fwCCVL/ |
| `/images/gallery/bamboo-bedroom.jpg` | https://www.instagram.com/p/Dda98fwCCVL/ |
| `/images/gallery/bamboo-light.jpg` | https://www.instagram.com/p/DdTZOudCAle/ |
| `/images/gallery/bamboo-living.jpg` | https://www.instagram.com/p/Db5UzdnCGMY/ |
| `/images/gallery/bamboo-hallway.jpg` | https://www.instagram.com/p/Db5UzdnCGMY/ |
| `/images/gallery/bamboo-tall-window.jpg` | https://www.instagram.com/p/Db5UzdnCGMY/ |
| `/images/gallery/bamboo-kitchen-window.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/gallery/bamboo-office.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/gallery/bamboo-dining.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/gallery/bamboo-cafe.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/gallery/bamboo-bathroom.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/gallery/bamboo-bathroom-sink.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/gallery/bamboo-dark-kitchen.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/gallery/plisse-skylight-1.jpg` | https://www.instagram.com/p/DdVo-1FiIpq/ |
| `/images/gallery/plisse-skylight-2.jpg` | https://www.instagram.com/p/DdVo-1FiIpq/ |
| `/images/gallery/plisse-skylight-3.jpg` | https://www.instagram.com/p/DdVo-1FiIpq/ |
| `/images/gallery/plisse-macro.jpg` | https://www.instagram.com/p/DcgJQsFiMcq/ |
| `/images/gallery/plisse-profile.jpg` | https://www.instagram.com/p/DcgJQsFiMcq/ |
| `/images/gallery/plisse-fabric.jpg` | https://www.instagram.com/p/DcgJQsFiMcq/ |
| `/images/gallery/wood-bright.jpg` | https://www.instagram.com/p/DdTZOudCAle/ |
| `/images/gallery/bamboo-hardware.jpg` | https://www.instagram.com/p/Dda98fwCCVL/ |
| `/images/gallery/wood-half-open.jpg` | https://www.instagram.com/p/DdTZOudCAle/ |

| `/images/instagram/post-screen.jpg` | https://www.instagram.com/p/DeOhuBpCIn0/ |
| `/images/instagram/post-bamboo.jpg` | https://www.instagram.com/p/Dda98fwCCVL/ |
| `/images/instagram/post-office.jpg` | https://www.instagram.com/p/DdTZOudCAle/ |
| `/images/instagram/post-bamboo-office.jpg` | https://www.instagram.com/p/Db5UzdnCGMY/ |
| `/images/instagram/post-questions.jpg` | https://www.instagram.com/p/DanVJdcCKsj/ |
| `/images/instagram/post-rods.jpg` | https://www.instagram.com/p/DZKit6yIorJ/ |
| `/images/gallery/roller-day-night.jpg` | https://www.instagram.com/p/DMu4VgTI_bK/ |
| `/images/gallery/roller-cassette.jpg` | https://www.instagram.com/p/DKbe_s9Id40/ |

## Client-provided photographs

The salon supplied two photographs of its illuminated shop sign on 2026-12-03;
they replaced the earlier Instagram derivatives with the same file names:

| File | Photograph |
| --- | --- |
| `/images/home/showroom.jpg` | The yellow sun and blue «День Ночь» sign above the salon entrance |
| `/images/home/contacts-interior.jpg` | The interior wall sign listing ролло-шторы, карнизы and постельное бельё |

## Social cards

The social cards `/og/og-ru.jpg`, `/og/og-be.jpg` and `/og/og-en.jpg` contain no
photography. They are generated 1200 × 630 typographic miniatures of the site:
a day panel with the signage lockup, the salon tagline and the contacts, and a
night panel with the same lockup glowing behind the blinds hairlines. Regenerate
them with `python3 scripts/generate-og.py` after brand or copy changes; the
generator caches its fonts in `.cache/og-fonts`.

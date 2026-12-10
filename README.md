## About

### Description

«День Ночь» («Day Night») — the website of a salon of curtains, curtain rods and
blinds in Volkovysk, Belarus. The salon sells bamboo and wooden blinds, day-night
roller blinds, pleated blinds for skylights, curtain rods and home textiles, and
takes care of the whole job: a free on-site measurement with samples, custom
sizes, manufacture, installation and repair.

The website is an editorial, luxury-minimal tour through the salon's real
photography and its collections. It speaks three languages — Russian, Belarusian
and English — and offers two hand-tuned themes: a day theme of paper white,
near-black ink and sun-yellow, and a night theme of near-black surfaces and a
blue-violet accent. A blinds-shaped switch in the header flips between them with
a slat wipe.

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance
Stack: Next.js 16 (App Router), React 19, TypeScript (strict), next-intl 4
Styling: CSS Modules, CSS custom properties, no UI kit, no Tailwind
Typography: Playfair Display, Manrope (Cyrillic subsets, self-hosted by next/font)
Media: `next/image`, AVIF/WebP, the salon's own Instagram photography
Testing: Vitest, a custom i18n parity check
Deployment: Vercel, static prerender per locale
Version Control: Git, GitHub

### Live

- Russian — https://day-night-nu.vercel.app/ru
- Belarusian — https://day-night-nu.vercel.app/be
- English — https://day-night-nu.vercel.app/en

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — behaviour and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — reference analysis, visual language, typography
- [docs/content](docs/content) — content provenance and image credits
- [docs/ops](docs/ops) — deployment runbook
- [docs/qa](docs/qa) — verification reports

### Agent and model

- Agent: DeepSeek Harness
- Model: DeepSeek V4.1 Flash (Max)

The website was produced with this agent/model pair. Every commit in this
repository records the same information as `Agent:` and `Model:` git trailers;
the attribution is deliberately kept out of the website content, message
catalogues and application code, and lives only in the repository metadata and
this documentation.

## State

### Path

1. Collected the salon's public Instagram profile and its 144 newest posts; curated
   and resized 42 photographic derivatives from eleven posts
2. Analysed the VORSE luxury-real-estate reference and derived the editorial
   design language, typography and the day/night palette
3. Implemented the trilingual Next.js application: routing, per-namespace message
   catalogues, content model, SEO metadata, JSON-LD, sitemap, robots, manifest and
   a trilingual styled 404 (ADR 0008)
4. Built the blinds-style theme switcher, the header/footer shell and both themes
5. Built the home page, four collection pages, the filterable gallery with a
   lightbox, the about page and the contacts page
6. Documented the project, its data provenance and its architectural decisions
7. Deployed to Vercel and added the repository as a submodule of
   `kuzminklk/artificial-intelligence`

### To-dos

- Confirm opening hours, e-mail/Telegram/Viber and the legal name with the client
- Add a price list once the salon provides one
- Add automated visual regression checks for the themes and the gallery lightbox

## Usage

### Clone

```bash
git clone https://github.com/kuzminklk/day-night
cd day-night
```

### Run

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000); the root redirects to a
locale (`/ru`, `/be` or `/en`).

### Build

```bash
pnpm build
pnpm start
```

### Verify

```bash
pnpm check            # typecheck + lint + i18n parity + tests
pnpm format:check     # prettier
```

### Deploy

The site is deployed on Vercel from this repository; see
[docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md).

## Licence

Code is MIT (see [LICENSE](LICENSE)). The salon's copy and photography are the
salon's property and are not covered by the MIT licence.

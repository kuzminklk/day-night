# Vercel deployment

## Project

| Field | Value |
| --- | --- |
| Vercel project | `day-night` |
| Project ID | `prj_yyseeYEcQilPfUDOFfVGzf9bOlvf` |
| Team | `kuzminklk` (personal scope), team id `team_eKHdlzyIpIXyna81thEhuUi0` |
| Framework | Next.js (auto-detected) |
| Production branch | `main` |
| Repository | https://github.com/kuzminklk/day-night |
| Domain | https://day-night-nu.vercel.app |

The project was created through the Composio **Vercel** MCP toolkit
(`VERCEL_CREATE_PROJECT2`) and linked to the GitHub repository. Deployments are
triggered explicitly with `VERCEL_CREATE_NEW_DEPLOYMENT` using the GitHub source
(`repoId` 1479929676, `ref` `main`): the project was created through the API,
which leaves the automatic "deploy on push" Git integration disabled. To make a
push to `main` deploy automatically, enable Git deployments for the project in
the Vercel dashboard (Project → Settings → Git).

## Deployment history

| Date | Deployment | Result |
| --- | --- | --- |
| 2026-12-02 | `dpl_91hSSTBsXcopzke9TfaHcjrYHGa3` | production READY, aliased to https://day-night-nu.vercel.app |
| 2026-12-02 | `dpl_9ph2aPtGciLso5F9nEYiwBzLMnJy` | production READY — fixes PD-01: dotted root paths no longer 500, real `/favicon.ico` |
| 2026-12-02 | `dpl_BvzmUpnVYdtkonJeYNPUneRBebHK` | production READY — rewritten history release: agent/model attribution moved out of the site footer, commits carry `Agent:`/`Model:` trailers |
| 2026-12-02 | `dpl_4g42jsMHL32m9zw7qWvLKeEJa9Nt` | production READY — footer project credit line: «Digital Belarus» membership, author and source code |
| 2026-12-02 | `dpl_AeNVF1nSzgs8k8J9irjzHitkyMxu` | production READY — the project name is shown in the site language: «Цифровая Беларусь» / «Цыфровая Беларусь» / "Digital Belarus" |
| 2026-12-03 | `dpl_32RPeSXPfYRizzdN4Vu3LGe2WrCp` | production READY — signage-inspired theme-responsive brand lockup, regenerated icons, and the client's signage photographs on the home visit band and contacts hero |
| 2026-12-04 | `dpl_5ahzbBETc62L6ThQr5QuYWAVAaso` | production READY — the lockup is localized: ДЕНЬ / НОЧЬ, ДЗЕНЬ / НОЧ and DAY / NIGHT with their eyebrow labels |
| 2026-12-04 | `dpl_7P1LYpmEX2mAzU88HXeCgfa39hf2` | production READY — redesigned eye favicon and app icons, per-locale Open Graph cards replacing the blinds photograph |
| 2026-12-04 | `dpl_9xsuJVYHb4mTmyNPWRUPeE6nPV3e` | production READY — the eye lockup moved into the hero, typographic footer wordmark restored, photography-free day/night Open Graph miniatures |

The first attempt (`dpl_EAzun2iGDGRSBdHRjBWRauLrbzGN`) failed on the Vercel
build step because pnpm 11 reports install scripts it does not run as a failed
install. `pnpm-workspace.yaml` now declares `sharp`, `@swc/core` and
`@parcel/watcher` build scripts as deliberately skipped (`allowBuilds: false`);
those packages ship prebuilt binaries, so nothing is compiled.

## Required configuration

- Build command: `pnpm build` (default).
- Install command: `pnpm install` (default).
- Output: `.next` (default).
- Environment: `NEXT_PUBLIC_SITE_URL` must hold the production URL so canonical
  links, Open Graph and JSON-LD point at the deployment domain instead of the
  fallback in `src/lib/site.ts`.
- Node version: Vercel default (project created with Node 26.x). The project
  requires Node ≥ 20.9 per Next.js 16.
- `pnpm-workspace.yaml` sets `verifyDepsBeforeRun: false` and marks
  `sharp`, `@swc/core` and `@parcel/watcher` as ignored builds: their prebuilt
  binaries are sufficient and rebuilds are unnecessary.

## Deploy manually

1. Ensure `main` is pushed to GitHub.
2. Create a deployment from the GitHub source for the repository id `1479929676`
   and ref `main` (MCP `VERCEL_CREATE_NEW_DEPLOYMENT`), or push a commit to
   `main` if git deployments are enabled.
3. Poll `VERCEL_GET_DEPLOYMENT` / `VERCEL_GET_DEPLOYMENT_EVENTS2` until the
   deployment is `READY` or `ERROR`.
4. Read the assigned production domain with `VERCEL_GET_PROJECT_DOMAINS`, add it
   as `NEXT_PUBLIC_SITE_URL` (`VERCEL_ADD_ENVIRONMENT_VARIABLE`), then redeploy so
   the absolute URLs match the domain.

## Rollback

1. List the project's deployments and pick the last `READY` production
   deployment (`VERCEL_GET_PROJECTS`/`VERCEL_GET_DEPLOYMENT`).
2. Promote it again with `VERCEL_CREATE_NEW_DEPLOYMENT` using the existing
   `deploymentId`, or redeploy the previous commit SHA with `gitSource.sha`.
3. Or revert the offending commit on `main` and push; Vercel rebuilds `main`.

## Troubleshooting

- **Build fails on `pnpm install` with `ERR_PNPM_IGNORED_BUILDS`** — the
  `ignoredBuiltDependencies` list in `pnpm-workspace.yaml` must name the packages
  whose build scripts are intentionally skipped.
- **Fonts fail during build** — `next/font/google` needs network access at build
  time; Vercel provides it. Do not switch to runtime Google Fonts.
- **Wrong canonical domain** — `NEXT_PUBLIC_SITE_URL` is missing in the project
  environment, or the site was deployed before the domain was assigned.
- **404 on `/`** — the next-intl middleware must be deployed; check that
  `src/proxy.ts` is present and `#[locale]` routes were prerendered.

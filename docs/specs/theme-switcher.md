# Spec — blinds theme switcher

Behaviour, accessibility and acceptance criteria for the day/night theme
switcher. Implementation: `src/components/theme/BlindsThemeSwitcher.tsx` +
`BlindsThemeSwitcher.module.css`, no-flash script in
`src/components/theme/ThemeScript.tsx`, shared contract in
`src/components/theme/theme.ts`.

## 1. Product intent

The salon controls light for a living. The theme switcher is the site's signature
interaction: a miniature **window with slats** and a sun→moon cue; toggling it
closes a **full-screen blind**, swaps the theme behind the cover and retracts the
blind. It is the only place where the visitor changes the theme; it lives in the
header on every page and is never duplicated in page content.

## 2. Terms and contract

| Constant               | Value                                                                               | Where                                         |
| ---------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------- |
| `THEME_STORAGE_KEY`    | `"daynight-theme"`                                                                  | `theme.ts`, inlined into the pre-paint script |
| `THEME_CHANGE_EVENT`   | `"daynight:theme-change"` (detail: `{theme}`)                                       | `theme.ts`                                    |
| `PREFERS_DARK_QUERY`   | `(prefers-color-scheme: dark)`                                                      | `theme.ts`                                    |
| `REDUCED_MOTION_QUERY` | `(prefers-reduced-motion: reduce)`                                                  | `theme.ts`                                    |
| Theme attribute        | `data-theme="light"` or `"dark"` on `<html>`                                        | `ThemeScript`, switcher                       |
| Fallback colour scheme | `style.colorScheme = theme` on `<html>`                                             | `ThemeScript`, switcher                       |
| Wipe slats             | 7 rows                                                                              | CSS + TS constants                            |
| Timing                 | cover 380 ms + 26 ms stagger per slat; reveal 340 ms + 26 ms stagger; total ≈ 1.1 s | TS + CSS (kept in sync)                       |
| Wipe z-index           | `--z-overlay` (200), above the sticky header (100)                                  | CSS                                           |

Component API:

```tsx
<BlindsThemeSwitcher
	label="Переключить тему: день или ночь" // aria-label (a11y.themeToggle)
	lightLabel="День" // tooltip when the current theme is dark
	darkLabel="Ночь" // tooltip when the current theme is light
	className="…"
/>
```

## 3. Visual acceptance criteria

### 3.1 The switch

- [ ] A pill control 60 × 44 px (`--switcher-w` × `--tap-target`) with a
      `--border-strong` hairline and transparent background. 44 px is the whole
      hit area, so it satisfies the touch-target rule without extra padding.
- [ ] Inside, a miniature window 28 × 20 px with a **sun** (filled accent disc,
      upper left) and a **crescent moon** (lower right).
- [ ] In the day theme: sun visible, moon hidden, **4 hairline slats open**
      (1 px lines at 22 / 42 / 62 / 82 % height).
- [ ] In the night theme: moon visible, sun hidden, slats **shut** (scaled 2.2×
      vertically, slightly brighter) with a staggered 45 ms-per-slat transition.
- [ ] The switch itself is monochrome except the accent-coloured sun/moon; it
      must read correctly on `--bg` in both themes and inside the translucent
      header.
- [ ] Hover: border becomes `--ink`, background `--accent-soft`; no layout shift.
- [ ] Focus-visible: global 2 px `--focus-ring` ring with 3 px offset, clearly
      visible on both themes (including over `--accent-soft`).
- [ ] Control size ≥ 44 × 44 px on touch (`--tap-target`), unchanged by the
      theme state.
- [ ] No text labels in the header; the control speaks through ARIA and tooltip.

### 3.2 The wipe

- [ ] Toggling covers the whole viewport with **7 horizontal slats** of
      `--bg`, each closing downwards (`scaleY(0 → 1)`, origin top) with a 26 ms
      stagger and `--ease-blinds`.
- [ ] While the screen is fully covered the theme swaps — the theme change is
      **never visible through the blind**.
- [ ] The blind then **retracts from the bottom up** (`scaleY(1 → 0)` with the
      stagger reversed).
- [ ] The overlay is portalled to `<body>`, so the header's `backdrop-filter`
      cannot clip it, and it covers the sticky header too.
- [ ] The overlay does not leak into layout: fixed, full viewport,
      `aria-hidden="true"` (no DOM for AT), removed after the animation.
- [ ] While the wipe is running, repeated clicks are ignored (no queued toggles,
      no double theme swap).
- [ ] No transition of page colours happens outside the cover; the header/
      footer chrome may not flicker.
- [ ] If the visitor toggles twice quickly, the final state is exactly one theme
      flip, with no orphaned timers or overlay left in the DOM.

## 4. Interaction acceptance criteria

- [ ] Pointer click toggles the theme.
- [ ] `Enter` and `Space` toggle it (native `<button>` keyboard behaviour).
- [ ] `role="switch"` with `aria-checked="true"` in the night theme and
      `"false"` in the day theme.
- [ ] Accessible name from `a11y.themeToggle` ("Переключить тему: день или ночь"
      / "Toggle theme: day or night" / "Пераключыць тэму: дзень або ноч").
- [ ] `title` shows the **next** state's localised name (theme.light/theme.dark).
- [ ] The control is reachable in the header's tab order, before the phone link.
- [ ] No hover-only requirement to operate it; no drag gesture.
- [ ] Toggling does not move focus, scroll the page or change the URL.

## 5. Persistence and defaults

- [ ] On first visit with no stored value, the theme follows
      `prefers-color-scheme` (`dark` → night, otherwise day).
- [ ] Toggling stores `light` or `dark` under `localStorage["daynight-theme"]`.
- [ ] On reload, the stored theme wins over the OS preference.
- [ ] If the stored value is absent or invalid, the OS preference is used and the
      invalid value is ignored.
- [ ] While no explicit choice is stored, OS `prefers-color-scheme` changes update
      the theme live.
- [ ] `localStorage` failures (private mode, quota) never break the page: the
      theme still applies for the session, no uncaught exceptions.
- [ ] A `storage` event for `daynight-theme` from another tab applies the theme in
      this tab without writing storage back (no loops).
- [ ] Every theme change dispatches `daynight:theme-change` with
      `detail.theme`, so page-level components (e.g. hero media) could react.

## 6. No flash of wrong theme (critical)

- [ ] `ThemeScript` runs **inline in `<head>`, before first paint**, in the same
      document as the CSS, and sets `data-theme` + `colorScheme` synchronously.
- [ ] The script also adds the `js` class to `<html>` (this is what arms the
      `.reveal` hidden state; it must not be gated behind theme storage).
- [ ] No theme-dependent CSS is applied before the script runs; the light theme
      is the CSS default in `:root`, and the script only needs to override it for
      night.
- [ ] Page is server-rendered; the script is the first piece of JS on the page
      and does not depend on React hydration.
- [ ] The script is wrapped in `try/catch`; it never throws on blocked storage.
- [ ] `<html>` carries `suppressHydrationWarning` (set by the layout) because the
      script mutates `data-theme` before hydration.
- [ ] Reloading in dark mode never flashes the light theme; toggling then
      reloading keeps the new theme with no flash.

## 7. Reduced motion

- [ ] `prefers-reduced-motion: reduce` → the theme switches **instantly**: no
      full-screen wipe, no slat animation (the overlay is never rendered).
- [ ] The miniature switch's slat/sun/moon transitions are also suppressed by the
      global reduced-motion rule in `base.css`.
- [ ] The preference is read at toggle time (`matchMedia`), so changing it in the
      OS takes effect without reloading.
- [ ] No vestigial timers run when motion is reduced (the toggle returns
      synchronously).

## 8. Performance constraints

- [ ] No animation library; CSS transforms/opacity only (no layout-affecting
      properties on the overlay).
- [ ] The wipe is created on demand and unmounted after use; it is not rendered
      in the initial payload.
- [ ] The inline no-flash script is < 600 bytes and executes in well under 1 ms.
- [ ] The switcher adds only a tiny client island; the header itself stays a
      server component.
- [ ] No images or fonts fetched by the switcher; the icons are the SVG geometry
      in `Logo.tsx`/CSS.
- [ ] Animations must hold 60 fps on a mid-range phone: 7 transformed fixed
      layers, no blurs or box-shadows on the slats, `will-change` avoided or
      released after the wipe.
- [ ] The full-screen overlay is `aria-hidden` and must not trigger layout shift
      (no scrollbar removal — the page scroll is not locked during the ~1.1 s
      wipe).

## 9. Theme application details

- `document.documentElement.dataset.theme = theme` is the single source of truth;
  every token derives from `[data-theme='light'|'dark']` in
  `src/styles/tokens.css`.
- `document.documentElement.style.colorScheme = theme` keeps native form
  controls, scrollbars and the browser UI in sync.
- The switch reads the current theme via `useSyncExternalStore` backed by the
  `data-theme` attribute and `daynight:theme-change`; it never keeps a second
  copy of the theme state.
- The simulated "system" snapshot is always `light`; after hydration the real
  value is read from the DOM. No hydration mismatch is allowed.
- Other components must not write `data-theme` or `localStorage` directly. If a
  page needs theme-dependent media, use CSS (`[data-theme='dark'] .hero-day {
display:none }`) or listen for `daynight:theme-change`.

## 10. Manual test checklist

1. Fresh profile, OS light → day theme, no flash on reload.
2. Fresh profile, OS dark → night theme on first paint, no flash.
3. Toggle → wipe covers, theme swaps hidden, blind retracts; localStorage holds
   the new value.
4. Reload → chosen theme preserved, no flash.
5. Keyboard: Tab to the switch, Space and Enter toggle; aria-checked follows.
6. Screen reader announces "switch", the label and checked state.
7. OS reduced motion on → toggle is instant, no overlay.
8. Toggle from the mobile menu context: header switch still works; the menu does
   not reopen or shift.
9. Private/incognito with storage blocked → theme still toggles for the session.
10. Two tabs open → toggling in one updates the other.
11. Invalid stored value (`localStorage.setItem('daynight-theme','blue')`) → OS
    preference used, no error.
12. Rapid double click → exactly one theme change, overlay cleaned up.
13. Lighthouse/axe: no contrast failures on the switch in either theme.

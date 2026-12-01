# 0002 — Two hand-tuned themes with a blinds-style switcher

- Status: accepted
- Date: 2026-12-02

## Context

The salon is called «День Ночь» (Day Night) and the user asked for both a light
and a dark theme, with the theme switcher shaped like blinds. The themes have a
fixed palette: light — white, black and yellow; dark — black with a blue-violet
accent. Photography must remain truthful, so image tones are not inverted.

## Decision

1. Themes are implemented as semantic CSS custom properties on
   `:root` (light) and `[data-theme='dark']`, not by swapping class prefixes in
   components. Components use only semantic tokens (`--bg`, `--ink`, `--accent`, …).
2. The initial theme is applied before first paint by an inline script
   (`ThemeScript`): stored choice in `localStorage`, otherwise
   `prefers-color-scheme`. The `<html>` element carries `data-theme` and
   `color-scheme`.
3. The switcher is a `role="switch"` button drawn as a small window with venetian
   slats; toggling runs a slat wipe and flips the theme. It respects
   `prefers-reduced-motion` and is keyboard operable.
4. There is exactly one switcher, in the site header. It is never duplicated in
   page content.

## Consequences

- No flash of the wrong theme; the theme survives navigation (client-side
  navigation keeps the attribute, full reloads re-apply it from storage).
- Both themes must be checked for contrast on every new component (WCAG 2.2 AA).
- Photography needs no duplicate assets: a single image works in both themes;
  atmosphere images may use CSS filters for a monochrome treatment.
- `color-scheme` updates native scrollbars and form controls.

## Alternatives

- **`prefers-color-scheme` only** — no user control, which would ignore the
  explicit request for a switcher.
- **Tailwind `dark:` variants** — the project deliberately avoids Tailwind.
- **Two parallel token sets per component** — verbose and easy to desynchronise.

# 0004 — CSS Modules with design tokens; no Tailwind or UI kit

- Status: accepted
- Date: 2026-12-02

## Context

The site needs a distinctive editorial visual language, two themes and strong
typography control. The team is small and the site is small, so a heavy CSS
toolchain is unnecessary overhead.

## Decision

- Hand-written CSS Modules, one per component, plus three global stylesheets:
  `tokens.css` (custom properties for both themes), `base.css` (reset,
  typography, utilities) and the component-local modules.
- Design tokens are the contract between the design system and the sections:
  colour roles, type scale, spacing, radii, motion and layout are read from
  custom properties, never hardcoded.
- No Tailwind, no CSS-in-JS, no UI kit, no animation library.

## Consequences

- Full control over the editorial look and a very small CSS payload.
- Themes flip by overriding token values, not by rewriting component styles.
- The team must keep the token contract in sync; missing tokens are added to
  `tokens.css` first and only then used.
- CSS Modules are locally scoped, which keeps parallel work on separate folders
  conflict-free.

## Alternatives

- **Tailwind** — fast to start but produces a generic look and fights bespoke
  editorial typography; also adds a build dependency the project does not need.
- **CSS-in-JS** — runtime cost and extra client JavaScript for a static site.
- **Sass/Less** — native nesting and custom properties cover our needs.

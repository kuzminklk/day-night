# 0005 — Static marketing site with no backend, no forms, no tracking

- Status: accepted
- Date: 2026-12-02

## Context

The salon's conversion action is a phone call or an Instagram message. There is
no booking system, no CRM integration and no one to maintain a server.

## Decision

- The site is static: all routes are prerendered per locale at build time and
  served from a CDN.
- There is no contact form and no backend. Calls to action are `tel:` links,
  the Instagram profile, and a Google Maps link.
- No analytics, no third-party embeds, no cookies. The theme preference is kept
  in `localStorage`; the locale lives in the URL.
- Privacy policy surface is therefore minimal: nothing is collected or stored.

## Consequences

- Excellent performance, low cost and effectively no attack surface.
- The salon must handle enquiries by phone/Instagram, which matches how it
  already works.
- If the client later wants a form or booking, it must be added deliberately
  with a privacy review and a new ADR.

## Alternatives

- **Contact form with an e-mail service** — needs a maintained endpoint, spam
  protection and a privacy policy; no requirement from the client.
- **DIKIDI/booking embed** — the salon does not use an online booking system.
- **Analytics** — the salon did not ask for it and it would add a consent
  burden.

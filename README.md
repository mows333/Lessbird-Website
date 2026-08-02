# Lessbird — Website

Marketing landing page for **Lessbird**, the iOS subscription manager.
[App Store](https://apps.apple.com/de/app/lessbird/id6756632556)

Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/layout.tsx` | Root layout, fonts, Cookiebot consent script |
| `src/app/globals.css` | Design tokens and the shared `.mock-card` glass material |
| `src/components/Hero.tsx` | Hero with the phone photo and gradient bloom |
| `src/components/Features.tsx` | Asymmetric bento grid (7/5 → 5/7) |
| `src/components/mockups/` | App UI mockups, built in code rather than images |
| `src/components/Pricing.tsx` | Interactive plan selector |
| `src/components/Footer.tsx` | Links, legals, cookie settings |

## Notes

**Typography** — Satoshi (Black 900, `-6%` tracking, `102.9%` line height) is loaded from Fontshare in `layout.tsx`.

**Mockups** — The app screenshots in the features section are rendered as DOM + CSS, not exported images, so they stay sharp at any size and are edited in code. Sample figures reconcile with the hero total: 96,40 + 41,99 + 35,41 = 173,80 €.

**Cookiebot** — Deliberately a plain `<script>` in `<head>` rather than `next/script`. `data-blockingmode="auto"` can only block trackers it sees before they execute, and `next/script` defers execution past hydration. React's dev-only hydration check flags the tag because Cookiebot injects a sibling script into `<head>`; production builds are clean. The banner only renders on domains authorised in the Cookiebot Manager, so it stays hidden on `localhost`.

**Legals** — The site legals (Impressum, Datenschutz) point at `dotiy.de` and are separate from the in-app legal pages on `legal.dotiy.de`.

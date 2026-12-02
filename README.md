# Garv Malik — Portfolio

Personal portfolio of **Garv Malik**, UX/UI & Product Designer based in Tampere, Finland (M.Sc. in Human-Technology Interaction at Tampere University; B.Tech in Computer Science).

Live domain: [https://garvmalik.lol](https://garvmalik.lol)

## Design System & Architecture

- **Framework**: Next.js 16 (App Router, React 19 Server Components + focused Client Islands)
- **Typography**: Self-hosted via `next/font/google`
  - **Instrument Sans** (`--font-sans`) — Primary editorial headings, UI, and body prose
  - **Newsreader** (`--font-serif`) — Selective italic display emphasis and callouts
  - **IBM Plex Mono** (`--font-mono`) — Numeric indices, statistical tables, and technical metadata
- **Colour & Theme System**: CSS Custom Properties (`data-theme="light"` warm archival paper `#F6F4EF` default, with zero-FOUC toggle to `data-theme="dark"` deep warm charcoal `#111110`), all text/accent pairs verified to WCAG 2.2 Level AA/AAA.
- **Motion & Performance**: Instant first paint (no blocking entrance loader), progressive View Transitions API route navigation, lightweight `IntersectionObserver` scroll reveals, and full `prefers-reduced-motion` / `prefers-contrast: more` support.
- **Content Registry**: [`src/data/projects.ts`](./src/data/projects.ts) serves as the single source of truth across the homepage showcase, navigation, circular next/previous links, and generated `sitemap.xml`.
- **Open Graph**: Programmatic `1200×630` editorial preview images generated per route via `next/og`.

## Development

```bash
npm run dev     # Start local dev server on http://localhost:3000
npm run lint    # Run ESLint
npm run build   # Production build & static route verification
```

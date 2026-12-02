# Garv Malik · Portfolio

Personal portfolio of **Garv Malik**, UX and Product Designer based in Tampere, Finland (M.Sc. in Human-Technology Interaction at Tampere University; B.Tech in Computer Science).

Live domain: [https://garvmalik.lol](https://garvmalik.lol)

## Design & Engineering Architecture

- **Framework**: Next.js 16 (App Router, React 19 Server Components with focused Client Islands)
- **Typography**: Self-hosted via `next/font/google`
  - **Newsreader** (`--font-display`): Expressive serif display statements, case study headlines, and italic pull insights
  - **Geist** (`--font-sans`): Crisp grotesque UI, subheadings, and long-form prose
  - **Geist Mono** (`--font-mono`): Tabular figures, solar coordinates, and statistical tables
- **Palette & Horizon Theme**: High-contrast gallery chalk (`#F7F7F4`) in daylight mode and obsidian (`#0B0C0F`) in night mode, paired with an interactive `Tampere 61.5° N` 24-hour solar horizon slider computed from NOAA solar elevation equations and zero-FOUC persistence.
- **Accessibility & Performance**: Instant first paint (no entrance loader), keyboard-operable interactive previews, semantic `ChapterRail` case study navigation, WCAG 2.2 AA contrast verification, and full `prefers-reduced-motion` and `prefers-contrast: more` support.
- **Content Registry**: [`src/data/projects.ts`](./src/data/projects.ts) serves as the single source of truth across all eight projects, filtering, adjacent project navigation, and `sitemap.xml`.

## Development

```bash
npm run dev     # Start local dev server on http://localhost:3000
npm run lint    # Run ESLint
npm run build   # Production build & static route verification
```

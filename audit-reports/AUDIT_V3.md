# Audit Report — V3 (Creative Direction Reset: Killing "Safe SaaS Template" Monotony)

---

## A. Audit Metadata

| Field | Value |
|---|---|
| **Audit Version** | V3 (Visual Identity, Interactive Canvas & Editorial Rhythm Audit) |
| **Date** | 2026-12-02 |
| **Repository** | `my-portfolio` (`origin: https://github.com/GarvMalik/portfolio.git`) |
| **Branch** | `main` |
| **Baseline Commit** | `97a8b98` (Post-V2 remediation) |
| **Trigger** | Owner visual review of deployed V2 site: *"still design is too boring"* |
| **Benchmarks Compared** | Vandana Rajesh (`vandanar.design`), Andreas Kruszakin (`andreas.vision`), Blue Square X (`bluesqx.com`), and 2025–2026 Awwwards design-engineer portfolios |

---

## B. Honest Creative Director Diagnosis

Commit `97a8b98` achieved a spotless engineering baseline (0 production vulnerabilities, 11 MB asset footprint, 6/6 unit tests, 19/19 Playwright + `axe-core` WCAG 2.2 AA tests passing across all 9 routes in light and dark modes).

**Yet visually, V2 still fails the memorability test.** Side-by-side comparison of V2 (`01_home_light_0.jpg`–`04_home_dark_0.jpg`) against the three target references explains exactly why the owner still finds it boring:

1. **`PORT-V3-001` (P1 — Flat, Forgettable First Screen):** V2 opens like a safe SaaS blog post: a standard left-aligned medium headline, three lines of grey text, a small boxed widget in the corner, and plain flat `#F7F7F4` background. By contrast, `vandanar.design` commands the entire viewport with monumental staggered poster typography + a live cursor-reactive ink canvas, `andreas.vision` frames the entire hero in a bold interactive dithered blue pixel-cloud field, and `bluesqx.com` uses cinematic darkroom scale and light beams. V2 has **no signature interactive visual field** and **no poster-scale drama**.
2. **`PORT-V3-002` (P1 — Disconnected Solar Instrument):** In V2, `TampereHorizon` sits isolated inside a white rectangular dashboard card that changes only a nearly invisible `10%` radial wash. Dragging the Tampere horizon across `0°` should visibly transform a **full-bleed interactive Nordic Light & Aurora Canvas** right behind the hero—shifting smoothly from crisp dithered Scandinavian daylight sky and golden solar ripples into shimmering emerald aurora borealis curtains at night.
3. **`PORT-V3-003` (P1 — Monotonous Wall of Identical Dark Rounded Boxes):** Scrolling down V2 shows 8 consecutive dark rounded rectangles sitting on flat chalk. There is no full-bleed darkroom contrast break (like `bluesqx.com`), no light architectural contrast stage to punctuate the rhythm, and no quick scannable **Index Ledger** mode for recruiters who want to scan all 8 projects at a glance.
4. **`PORT-V3-004` (P2 — Conventional Navigation & Understated Closing):** The top bar reads like a default Tailwind starter header, and the footer lacks monumental monograph presence and live Tampere local-time personality.

---

## C. V3 Creative & Engineering Action Plan

1. **Full-Viewport Interactive Nordic Light & Aurora Canvas (`src/components/NordicLightCanvas.tsx`):**
   - Custom 60fps DPR-aware HTML5 `<canvas>` framed directly in the hero section, synchronized with `TampereHorizon`'s exact solar phase (`daylight`, `golden`, `blue-twilight`, `deep-twilight`, `night`) and active theme.
   - **Daylight / Golden Hour:** Crisp graphic **dithered Nordic sky-grid & light field** (sculptural Bayer/halftone luminous cells + interactive cursor-reactive light ripples; clicking anywhere casts an expanding solar refraction ring).
   - **Twilight / Night:** Transforms smoothly into **flowing Nordic Aurora Borealis dithered light curtains** (emerald + Nordic indigo + crisp starlight dots) that bend toward the cursor.
   - Respects `prefers-reduced-motion: reduce` (renders a calm, static graphic composition with zero animation loop) and keeps a clean contrast-protected center behind hero typography (`> 14:1` contrast, 0 `axe-core` violations).
2. **Monumental Staggered Poster Hero (`src/app/page.tsx` & `src/components/TampereHorizon.tsx`):**
   - Full-width staggered display typography (`clamp(3.2rem, 7.6vw, 7.2rem)`): upright `Design that thinks,` anchored left, italic `software that ships.` dramatically offset right.
   - Restyle `TampereHorizon` as a sleek translucent architectural hardware dial (`backdrop-blur-md`) anchored in the hero footer rail directly controlling the live canvas and radial theme wipe, paired with a subtle `"Move to bend the light · Click for a ripple"` interactive affordance.
3. **Floating Architectural Capsule Header (`src/components/SiteHeader.tsx`):**
   - Upgrade desktop navigation to a refined floating translucent capsule bar with crisp contrast, live route breadcrumb, tactile Day/Night pill switch, and scroll-driven case-study reading hairline.
4. **Rhythmic Gallery + Scannable Index Mode (`src/components/ProjectShowcase.tsx`):**
   - Add a tactile `Gallery / Index` view switcher (with `layoutId` spring thumb) alongside the Work category filters.
   - **Gallery view:** Break the monotony of identical dark boxes:
     - **Full-bleed darkroom cinema band** (`bg-[#060B08]`) for `Talos Care`, breaking cleanly edge-to-edge out of the light chalk page with an ambient voice-orb glow behind the 4 phones.
     - **Light Nordic architectural stage** (`#E5ECF4`) for `MyTown` contrasting sharply next to espresso-dark `CityLoop`.
     - **Interactive hover/tap acoustic band selector** on the `Noise & Reaction Time` card (`Silent` / `Moderate` / `Loud`) and a **living multi-trace EEG card** so the research row feels tactile and playable.
   - **Index view:** Clean full-width Swiss editorial ledger (`01`–`08`, title, discipline, year, outcome) with smooth hover elevation and instant keyboard scannability.
5. **Monograph Footer (`src/components/SiteFooter.tsx`):**
   - Monumental closing typography (`Let's build something worth using.`), tactile animated `CopyEmail`, live Tampere time readout, and social links.

---

## D. Acceptance Criteria (V3 Gate)

- Visual inspection via Retina Desktop (`1440×900` Light & Dark) and Mobile (`375×812`) confirms unmistakable visual personality, bold typographic scale, interactive Nordic light/aurora hero canvas, full-bleed darkroom contrast break, and zero template monotony.
- Zero em dashes (`—`), zero decorative uppercase AI eyebrows, zero invented metrics.
- `npm audit --omit=dev` = 0 vulnerabilities; `public/` < 15 MB; `npm run lint`, `npm run typecheck`, `npm run build` (22/22 `○ Static`), `npm test` (6/6+), and `npm run test:e2e` (20/20+ including 0 `axe-core` WCAG 2.2 AA violations across all 9 routes in both Light and Dark modes) all pass cleanly.
- Committed and pushed to `origin/main`.
